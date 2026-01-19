"use client";

import React from "react";

const companies = [
  { name: "Upwork", icon: "diamond" },
  { name: "VIOME", icon: "change_history" },
  { name: "ActiveCampaign", icon: "all_inclusive" },
  { name: "CORSAIR", icon: "sailing" },
  { name: "Thumbtack", icon: "code_blocks" },
  { name: "Shopify", icon: "store" },
  { name: "Stripe", icon: "payments" },
  { name: "Slack", icon: "chat" },
  { name: "Zoom", icon: "videocam" },
  { name: "Dropbox", icon: "cloud" },
  { name: "Atlassian", icon: "code" },
  { name: "Salesforce", icon: "trending_up" },
  { name: "HubSpot", icon: "insights" },
  { name: "Zendesk", icon: "support_agent" },
  { name: "Intercom", icon: "forum" },
  { name: "Notion", icon: "description" },
  { name: "Figma", icon: "design_services" },
  { name: "Adobe", icon: "palette" },
];

export function InfiniteLogoScroll() {
  // Duplicar el array múltiples veces para efecto infinito suave
  const duplicatedCompanies = [...companies, ...companies, ...companies];

  return (
    <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 pb-12 overflow-hidden">
      {/* Gradient masks para fade effect en los bordes */}
      <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none" />
      
      <div className="relative overflow-hidden">
        <div className="flex items-center gap-x-12 gap-y-8 animate-scroll-infinite">
          {duplicatedCompanies.map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="flex items-center gap-2 text-white/60 font-bold text-xl whitespace-nowrap flex-shrink-0 hover:text-white hover:scale-110 transition-all duration-300 px-4 group"
            >
              <span className="material-symbols-outlined text-2xl text-sage-200/70 group-hover:text-sage-200 transition-colors">
                {company.icon}
              </span>
              <span className="group-hover:text-sage-100 transition-colors">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
