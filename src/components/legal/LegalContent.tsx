'use client';

import React, { ReactNode } from 'react';
import MainLayout from '../layout/MainLayout';

interface LegalContentProps {
  title: string;
  updatedAt: string;
  children: ReactNode;
}

const LegalContent: React.FC<LegalContentProps> = ({ title, updatedAt, children }) => {
  return (
    <MainLayout>
      <section className="site-section bg-slate-50">
        <div className="site-shell">
          <article className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 lg:p-10">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-secondary mb-2">
              {title}
            </h1>
            <p className="text-sm text-gray-500 mb-8">Última atualização em {updatedAt}</p>
            <div className="space-y-6 text-gray-700 leading-relaxed [&_h2]:text-xl md:[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_h2]:mt-8 [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_a]:break-words [&_a]:text-red-800 [&_a]:underline">
              {children}
            </div>
          </article>
        </div>
      </section>
    </MainLayout>
  );
};

export default LegalContent;
