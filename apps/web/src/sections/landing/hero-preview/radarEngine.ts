import {
  OpportunityItem,
  UserCareerProfile,
} from './heroPreviewData';

export interface ProfileAlignmentResult {
  matchedPrimarySkills: string[];
  matchedSecondaryAndTools: string[];
  matchedDevelopingSkills: string[];
  allMatchedSkills: string[];
  matchedRoles: string[];
  matchedLocations: string[];
  workModeMatched: boolean;
  experienceFit: 'exact' | 'adjacent' | 'stretch';
  explanationBullets: string[];
  alignmentSummaryChips: string[];
  /** Internal deterministic ordering weight used strictly for sorting; never exposed as a fake AI percentage. */
  internalRankWeight: number;
}

export interface EvaluatedOpportunity {
  opportunity: OpportunityItem;
  alignment: ProfileAlignmentResult;
}

const normalize = (value: string): string => value.trim().toLowerCase();

function intersectCaseInsensitive(userValues: string[], targetValues: string[]): string[] {
  const targetMap = new Map(targetValues.map((item) => [normalize(item), item]));
  const matched: string[] = [];
  for (const userVal of userValues) {
    const found = targetMap.get(normalize(userVal));
    if (found && !matched.includes(found)) {
      matched.push(found);
    }
  }
  return matched;
}

function formatList(items: string[], max = 3): string {
  const slice = items.slice(0, max);
  if (slice.length === 0) return '';
  if (slice.length === 1) return slice[0];
  if (slice.length === 2) return `${slice[0]} and ${slice[1]}`;
  return `${slice.slice(0, -1).join(', ')}, and ${slice[slice.length - 1]}`;
}

/**
 * Evaluates why an opportunity surfaced for the given UserCareerProfile.
 * All explanations are derived deterministically from the user's selected
 * skills, preferred roles, locations, experience, and the item's evidence.
 */
export function evaluateOpportunityForProfile(
  profile: UserCareerProfile,
  opportunity: OpportunityItem
): ProfileAlignmentResult {
  const matchedPrimarySkills = intersectCaseInsensitive(
    profile.skills.primary,
    opportunity.relevantTechnologies
  );
  const matchedSecondaryAndTools = intersectCaseInsensitive(
    [...profile.skills.secondary, ...profile.skills.tools],
    opportunity.relevantTechnologies
  );
  const matchedDevelopingSkills = intersectCaseInsensitive(
    profile.skills.developing,
    opportunity.relevantTechnologies
  );

  const allMatchedSkills = Array.from(
    new Set([
      ...matchedPrimarySkills,
      ...matchedSecondaryAndTools,
      ...matchedDevelopingSkills,
    ])
  );

  const matchedRoles = intersectCaseInsensitive(
    profile.preferredRoles,
    opportunity.relevantRoles
  );

  const matchedLocations = intersectCaseInsensitive(
    profile.preferredLocations,
    opportunity.locations
  );

  const workModeMatched = Boolean(
    opportunity.workMode && profile.preferences.workModes.includes(opportunity.workMode)
  );

  const years = profile.experience.years;
  const { minYears, maxYears } = opportunity.experienceTarget;
  let experienceFit: 'exact' | 'adjacent' | 'stretch' = 'stretch';
  if (years >= minYears && years <= maxYears) {
    experienceFit = 'exact';
  } else if (Math.abs(years - minYears) <= 1 || Math.abs(years - maxYears) <= 1) {
    experienceFit = 'adjacent';
  }

  // Build transparent, profile-grounded explanation bullets
  const explanationBullets: string[] = [];

  if (allMatchedSkills.length > 0) {
    explanationBullets.push(
      `Your ${formatList(allMatchedSkills, 3)} skills match the technical requirements.`
    );
  } else {
    explanationBullets.push(
      `Uses ${formatList(opportunity.relevantTechnologies, 2)}, adjacent to your current stack.`
    );
  }

  if (matchedRoles.length > 0) {
    explanationBullets.push(
      `Relevant to your preferred ${formatList(matchedRoles, 2)} role${matchedRoles.length > 1 ? 's' : ''}.`
    );
  } else {
    explanationBullets.push(
      `Focuses on ${opportunity.relevantRoles[0]}, adjacent to your preferred roles.`
    );
  }

  if (matchedLocations.length > 0) {
    const hasDistinctWorkMode =
      opportunity.workMode &&
      workModeMatched &&
      !matchedLocations.some((l) => normalize(l) === normalize(opportunity.workMode!));
    const workModeText = hasDistinctWorkMode ? ` (${opportunity.workMode})` : '';
    explanationBullets.push(
      `${formatList(matchedLocations, 2)}${workModeText} matches your location preferences.`
    );
  } else {
    explanationBullets.push(
      `Based in ${formatList(opportunity.locations, 2)} (outside your current location filter).`
    );
  }

  if (experienceFit === 'exact') {
    explanationBullets.push(
      `Aligned with your ${profile.experience.level} (${years} yr${years === 1 ? '' : 's'}) experience.`
    );
  }

  if (opportunity.category === 'strong_evidence') {
    explanationBullets.push(
      'Multi-source company activity makes this worth investigating early.'
    );
  } else if (opportunity.category === 'early_signal') {
    explanationBullets.push(
      'Early technical indicator only — worth monitoring, not a confirmed vacancy.'
    );
  } else {
    explanationBullets.push(
      `Publicly advertised vacancy (${opportunity.jobListing?.publishedSource ?? opportunity.evidence.sourceName}).`
    );
  }

  // Compact chips for scan-friendly cards
  const alignmentSummaryChips: string[] = [];
  if (allMatchedSkills.length > 0) {
    alignmentSummaryChips.push(`${allMatchedSkills.length} skills matched`);
  }
  if (matchedRoles.length > 0) {
    alignmentSummaryChips.push(matchedRoles[0]);
  }
  if (matchedLocations.length > 0) {
    const primaryLoc = matchedLocations[0];
    const appendWorkMode =
      workModeMatched &&
      opportunity.workMode &&
      normalize(primaryLoc) !== normalize(opportunity.workMode);
    alignmentSummaryChips.push(
      `${primaryLoc}${appendWorkMode ? ` · ${opportunity.workMode}` : ''}`
    );
  }
  if (experienceFit === 'exact') {
    alignmentSummaryChips.push(opportunity.experienceTarget.label);
  }

  // Deterministic ranking weight:
  // Combines skill relevance, role alignment, location/work-mode fit,
  // experience fit, evidence quality, freshness, and vacancy availability.
  // Confirmed vacancies receive a baseline priority boost over single-indicator early signals
  // so a weak signal never outranks a strong confirmed job.
  const skillWeight =
    matchedPrimarySkills.length * 4 +
    matchedSecondaryAndTools.length * 2.5 +
    matchedDevelopingSkills.length * 1.5;
  const roleWeight = matchedRoles.length > 0 ? 5 : 0;
  const locationWeight = matchedLocations.length * 2.5 + (workModeMatched ? 2 : 0);
  const experienceWeight =
    experienceFit === 'exact' ? 4 : experienceFit === 'adjacent' ? 1.5 : 0;

  const evidenceAndCategoryWeight =
    opportunity.category === 'confirmed_job'
      ? 6
      : opportunity.category === 'strong_evidence'
      ? 5.5
      : 1.5;

  // Freshness bonus based on recency of observation/posting
  const observedTimestamp = Date.parse(opportunity.evidence.observedIsoDate) || 0;
  const baselineTimestamp = Date.parse('2026-11-15');
  const daysSinceBaseline = Math.max(0, (observedTimestamp - baselineTimestamp) / 86_400_000);
  const freshnessWeight = Math.min(3, daysSinceBaseline * 0.15);

  const internalRankWeight =
    skillWeight +
    roleWeight +
    locationWeight +
    experienceWeight +
    evidenceAndCategoryWeight +
    freshnessWeight;

  return {
    matchedPrimarySkills,
    matchedSecondaryAndTools,
    matchedDevelopingSkills,
    allMatchedSkills,
    matchedRoles,
    matchedLocations,
    workModeMatched,
    experienceFit,
    explanationBullets,
    alignmentSummaryChips,
    internalRankWeight,
  };
}

/**
 * Evaluates and ranks all opportunities for the active user profile.
 */
export function rankOpportunitiesForProfile(
  profile: UserCareerProfile,
  opportunities: OpportunityItem[]
): EvaluatedOpportunity[] {
  return opportunities
    .map((opportunity) => ({
      opportunity,
      alignment: evaluateOpportunityForProfile(profile, opportunity),
    }))
    .sort((a, b) => b.alignment.internalRankWeight - a.alignment.internalRankWeight);
}
