import React, { useState } from 'react';
import {
  Users,
  Mail,
  ExternalLink,
  Send,
  Building2,
  CheckCircle2,
  Search,
} from 'lucide-react';
import {
  ProfessionalContact,
  SAMPLE_PROFESSIONAL_CONTACTS,
} from './heroPreviewData';

interface ContactDiscoveryViewProps {
  onSelectContactForOutreach: (contact: ProfessionalContact) => void;
  onExploreCompany: (companyName: string) => void;
  companyFilter?: string;
}

export const ContactDiscoveryView: React.FC<ContactDiscoveryViewProps> = ({
  onSelectContactForOutreach,
  onExploreCompany,
  companyFilter,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedContactId, setSelectedContactId] = useState<string>('contact-1');

  const categories = [
    { id: 'all', label: 'All Contacts' },
    { id: 'Engineering Managers', label: 'Engineering Managers' },
    { id: 'Founders', label: 'Founders & CTOs' },
  ];

  const filteredContacts = SAMPLE_PROFESSIONAL_CONTACTS.filter((c) => {
    if (companyFilter && !c.company.toLowerCase().includes(companyFilter.toLowerCase())) {
      // If parent passed specific companyFilter
    }
    if (activeCategory === 'all') return true;
    if (activeCategory === 'Founders') {
      return c.category === 'Founders' || c.category === 'CTOs';
    }
    return c.category === activeCategory;
  }).filter((c) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.company.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-3 font-sans text-xs text-left">
      {/* Top Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2">
            <Users className="size-4 text-site-blue-400" />
            <h3 className="text-sm font-semibold text-white">
              Professional Contact Discovery
            </h3>
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            Identify relevant engineering leaders and founders associated with active hiring signals
          </p>
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-1.5 bg-[#141414] px-2.5 py-1 rounded-lg border border-white/10 w-full sm:w-48">
          <Search className="size-3 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search contact or company..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-0 text-white text-[10px] outline-none w-full placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-all cursor-pointer whitespace-nowrap ${
              activeCategory === cat.id
                ? 'bg-site-blue-600 text-white shadow-xs'
                : 'bg-[#161616] text-muted-foreground hover:text-white border border-white/5'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Contacts Cards List */}
      <div className="space-y-3">
        {filteredContacts.map((contact) => {
          const isSelected = selectedContactId === contact.id;

          return (
            <div
              key={contact.id}
              onClick={() => setSelectedContactId(contact.id)}
              className={`rounded-xl p-3.5 transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-gradient-to-b from-[#181818] to-[#131313] border-site-blue-500/50 shadow-md ring-1 ring-site-blue-500/30'
                  : 'bg-[#131313] hover:bg-[#171717] border-white/5'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`size-10 rounded-xl ${contact.avatarColor} text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm border border-white/10`}
                  >
                    {contact.avatarInitials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-semibold text-white tracking-tight">
                        {contact.name}
                      </h4>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/5">
                        {contact.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-site-blue-300 font-medium mt-0.5">
                      {contact.role}
                    </p>
                    <p className="text-[11px] text-gray-300 font-medium">
                      {contact.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={contact.publicProfileUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="h-8 w-8 rounded-lg bg-[#202020] hover:bg-[#282828] border border-white/10 text-muted-foreground hover:text-white transition-colors cursor-pointer flex items-center justify-center shrink-0"
                    title="View LinkedIn Profile"
                  >
                    <ExternalLink className="size-3.5 shrink-0" />
                  </a>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectContactForOutreach(contact);
                    }}
                    className="h-8 px-3 rounded-lg bg-site-blue-600 hover:bg-site-blue-500 text-white text-[11px] font-medium transition-colors cursor-pointer shadow-xs inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
                  >
                    <Send className="size-3 shrink-0" />
                    <span>Prepare Outreach</span>
                  </button>
                </div>
              </div>

              {/* Relevance & Decision-Maker Context Note */}
              <div className="mt-2.5 p-2.5 rounded-lg bg-[#0e0e0e] border border-white/5 space-y-1">
                <span className="text-[9px] font-mono text-site-blue-300 uppercase tracking-wide block">
                  Decision-Maker Relevance Note:
                </span>
                <p className="text-[11px] text-gray-200 font-sans leading-relaxed">
                  {contact.relevanceNote}
                </p>
              </div>

              {/* Public Contact Details & Source Footer */}
              <div className="mt-2.5 pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-muted-foreground">
                <div className="flex items-center gap-1.5 text-gray-300">
                  <Mail className="size-3 text-site-blue-400" />
                  <span>Public Business Email:</span>
                  <code className="text-white bg-[#1e1e1e] px-1.5 py-0.5 rounded border border-white/5">
                    {contact.publicBusinessEmail}
                  </code>
                </div>

                <div className="flex items-center gap-2">
                  <span className="truncate max-w-[200px]" title={contact.source}>
                    Source: {contact.source}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onExploreCompany(contact.company);
                    }}
                    className="hover:text-white transition-colors flex items-center gap-1 text-site-blue-300"
                  >
                    <Building2 className="size-2.5" />
                    <span>Company Info</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Data Integrity Footnote */}
      <div className="p-2 rounded-lg bg-[#111111] border border-white/5 text-[9px] text-muted-foreground leading-normal flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="size-3 text-emerald-400" />
          Public professional contact details are displayed only when publicly shared by the company or individual.
        </span>
        <span className="text-site-blue-400 font-mono">No automated spamming</span>
      </div>
    </div>
  );
};
