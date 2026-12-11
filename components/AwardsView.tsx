'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  AWARD_PROGRAMS,
  AWARD_REGION_ORDER,
  VERIFIED_WINNERS,
  WINNER_CATEGORIES,
  type AwardProgram,
  type VerifiedAwardWinner,
} from '@/lib/awards-data';
import { companyById } from '@/lib/site-data';
import { Icon } from './Icons';

const YEARS = [2026, 2025, 2024, 2023] as const;

export function AwardsView() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'winners' ? 'winners' : 'regions';

  const [activeTab, setActiveTab] = useState<'regions' | 'winners'>(initialTab);

  // Tab A state
  const [selectedRegion, setSelectedRegion] = useState<string>('All Regions');
  const [programQuery, setProgramQuery] = useState<string>('');

  // Tab B state
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [winnerQuery, setWinnerQuery] = useState<string>('');

  const regionCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of AWARD_REGION_ORDER) counts.set(r, 0);
    for (const p of AWARD_PROGRAMS) {
      counts.set(p.region, (counts.get(p.region) ?? 0) + 1);
    }
    return counts;
  }, []);

  const filteredPrograms = useMemo(() => {
    const q = programQuery.trim().toLowerCase();
    return AWARD_PROGRAMS.filter((p) => {
      if (selectedRegion !== 'All Regions' && p.region !== selectedRegion) return false;
      if (
        q &&
        !`${p.name} ${p.region} ${p.deadline} ${p.awardingDate}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedRegion, programQuery]);

  const groupedPrograms = useMemo(() => {
    const map = new Map<string, AwardProgram[]>();
    for (const p of filteredPrograms) {
      const list = map.get(p.region) ?? [];
      list.push(p);
      map.set(p.region, list);
    }
    const ordered: [string, AwardProgram[]][] = [];
    for (const r of AWARD_REGION_ORDER) {
      const list = map.get(r);
      if (list?.length) ordered.push([r, list]);
    }
    for (const [r, list] of map.entries()) {
      if (!AWARD_REGION_ORDER.includes(r as (typeof AWARD_REGION_ORDER)[number])) {
        ordered.push([r, list]);
      }
    }
    return ordered;
  }, [filteredPrograms]);

  const filteredWinners = useMemo(() => {
    const q = winnerQuery.trim().toLowerCase();
    return VERIFIED_WINNERS.filter((w) => {
      if (selectedYear !== 'all' && w.year !== selectedYear) return false;
      if (selectedCategory !== 'All Categories' && w.category !== selectedCategory) return false;
      if (
        q &&
        !`${w.title} ${w.contractor} ${w.awardBody} ${w.location} ${w.summary} ${w.distinction}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedYear, selectedCategory, winnerQuery]);

  const groupedWinnersByYear = useMemo(() => {
    const map = new Map<number, VerifiedAwardWinner[]>();
    for (const y of YEARS) map.set(y, []);
    for (const w of filteredWinners) {
      const list = map.get(w.year) ?? [];
      list.push(w);
      map.set(w.year, list);
    }
    return YEARS.map((y) => [y, map.get(y) ?? []] as const).filter(
      ([, list]) => list.length > 0,
    );
  }, [filteredWinners]);

  return (
    <div>
      <section className="ab-awards-hero">
        <div>
          <span className="ab-awards-badge">
            <Icon name="award" />
            GLOBAL &amp; INDIAN CONSTRUCTION AWARDS
          </span>
          <h1>Construction &amp; Architecture Awards</h1>
          <p>
            Browse {AWARD_PROGRAMS.length} official construction and architecture award
            programs across {AWARD_REGION_ORDER.length} countries and regions, or explore
            verified global and Indian project winners from 2023 to 2026.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="ab-btn-primary"
            style={{
              background: activeTab === 'regions' ? '#ffffff' : 'rgba(255,255,255,0.16)',
              color: activeTab === 'regions' ? '#1e2348' : '#ffffff',
            }}
            onClick={() => setActiveTab('regions')}
          >
            Awards by Country &amp; Region ({AWARD_PROGRAMS.length})
          </button>
          <button
            type="button"
            className="ab-btn-primary"
            style={{
              background: activeTab === 'winners' ? '#ffffff' : 'rgba(255,255,255,0.16)',
              color: activeTab === 'winners' ? '#1e2348' : '#ffffff',
            }}
            onClick={() => setActiveTab('winners')}
          >
            Verified Winners (2023–2026)
          </button>
        </div>
      </section>

      {/* Tab Switcher */}
      <div className="ab-awards-tabs" role="tablist" aria-label="Awards sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'regions'}
          className={`ab-filter-pill ${activeTab === 'regions' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('regions')}
        >
          Awards by Country &amp; Region ({AWARD_PROGRAMS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'winners'}
          className={`ab-filter-pill ${activeTab === 'winners' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('winners')}
        >
          Verified Winners by Year (2023–2026) ({VERIFIED_WINNERS.length})
        </button>
      </div>

      {activeTab === 'regions' ? (
        <div>
          {/* Search & Region Filter */}
          <div className="ab-card-panel" style={{ marginBottom: 18, padding: 16 }}>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginBottom: 14 }}>
              <div className="ab-field" style={{ flex: '1 1 280px' }}>
                <label htmlFor="award-program-search" className="sr-only">
                  Search award programs
                </label>
                <input
                  id="award-program-search"
                  type="search"
                  placeholder="Search award name, country/region, or date..."
                  value={programQuery}
                  onChange={(e) => setProgramQuery(e.target.value)}
                />
              </div>
              <span className="ab-result-meta">
                Showing <strong>{filteredPrograms.length}</strong> of {AWARD_PROGRAMS.length} award programs
              </span>
            </div>

            <div className="ab-filter-row" style={{ margin: 0 }} role="group" aria-label="Filter awards by country or region">
              <button
                type="button"
                className={`ab-filter-pill ${selectedRegion === 'All Regions' ? 'is-active' : ''}`}
                onClick={() => setSelectedRegion('All Regions')}
              >
                All Regions ({AWARD_PROGRAMS.length})
              </button>
              {AWARD_REGION_ORDER.map((region) => {
                const count = regionCounts.get(region) ?? 0;
                if (!count) return null;
                return (
                  <button
                    key={region}
                    type="button"
                    className={`ab-filter-pill ${selectedRegion === region ? 'is-active' : ''}`}
                    onClick={() => setSelectedRegion(region)}
                  >
                    {region} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grouped by Region */}
          {groupedPrograms.length === 0 ? (
            <div className="ab-card-panel">
              <p style={{ color: 'var(--muted)' }}>
                No award programs matched your search.{' '}
                <button
                  type="button"
                  className="ab-rail-link"
                  onClick={() => {
                    setSelectedRegion('All Regions');
                    setProgramQuery('');
                  }}
                >
                  Reset filters
                </button>
              </p>
            </div>
          ) : (
            groupedPrograms.map(([region, list]) => (
              <section key={region} style={{ marginBottom: 28 }}>
                <div className="ab-sort-bar" style={{ marginBottom: 12 }}>
                  <h2 className="ab-page-title" style={{ fontSize: '1.15rem', margin: 0 }}>
                    {region}
                  </h2>
                  <span className="ab-count-pill">{list.length} awards</span>
                </div>
                <div className="ab-award-grid">
                  {list.map((award) => (
                    <article key={award.id} className="ab-award-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <span className="ab-count-pill" style={{ marginLeft: 0 }}>
                          {award.region}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                          {award.industry}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.02rem', fontWeight: 700, lineHeight: 1.35 }}>
                        <a
                          href={award.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ab-card-name"
                          style={{ fontSize: '1.02rem' }}
                        >
                          {award.name} ↗
                        </a>
                      </h3>

                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: 10,
                          marginTop: 'auto',
                          paddingTop: 10,
                          borderTop: '1px solid var(--ab-border)',
                          fontSize: '0.82rem',
                        }}
                      >
                        <div>
                          <span style={{ display: 'block', color: 'var(--muted)', fontSize: '0.74rem' }}>
                            Entry Deadline
                          </span>
                          <strong>{award.deadline}</strong>
                        </div>
                        <div>
                          <span style={{ display: 'block', color: 'var(--muted)', fontSize: '0.74rem' }}>
                            Awarding Date
                          </span>
                          <strong>{award.awardingDate}</strong>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      ) : (
        <div>
          {/* Verified Winners Filters */}
          <div className="ab-card-panel" style={{ marginBottom: 18, padding: 16 }}>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginBottom: 12 }}>
              <div className="ab-field" style={{ flex: '1 1 280px' }}>
                <label htmlFor="winner-search" className="sr-only">
                  Search verified award winners
                </label>
                <input
                  id="winner-search"
                  type="search"
                  placeholder="Search winning project, contractor, award body, or country..."
                  value={winnerQuery}
                  onChange={(e) => setWinnerQuery(e.target.value)}
                />
              </div>
              <span className="ab-result-meta">
                Showing <strong>{filteredWinners.length}</strong> verified winners
              </span>
            </div>

            <div className="ab-filter-row" style={{ margin: '0 0 10px' }} role="group" aria-label="Filter winners by year">
              <button
                type="button"
                className={`ab-filter-pill ${selectedYear === 'all' ? 'is-active' : ''}`}
                onClick={() => setSelectedYear('all')}
              >
                All Years (2023–2026)
              </button>
              {YEARS.map((y) => (
                <button
                  key={y}
                  type="button"
                  className={`ab-filter-pill ${selectedYear === y ? 'is-active' : ''}`}
                  onClick={() => setSelectedYear(y)}
                >
                  {y}
                </button>
              ))}
            </div>

            <div className="ab-filter-row" style={{ margin: 0 }} role="group" aria-label="Filter winners by category">
              {WINNER_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`ab-filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Chronological Winners by Year */}
          {groupedWinnersByYear.length === 0 ? (
            <div className="ab-card-panel">
              <p style={{ color: 'var(--muted)' }}>
                No verified winners matched your filters.{' '}
                <button
                  type="button"
                  className="ab-rail-link"
                  onClick={() => {
                    setSelectedYear('all');
                    setSelectedCategory('All Categories');
                    setWinnerQuery('');
                  }}
                >
                  Reset filters
                </button>
              </p>
            </div>
          ) : (
            groupedWinnersByYear.map(([year, winners]) => (
              <section key={year} style={{ marginBottom: 28 }}>
                <div className="ab-sort-bar" style={{ marginBottom: 12 }}>
                  <h2 className="ab-page-title" style={{ fontSize: '1.2rem', margin: 0 }}>
                    {year} Award Winners
                  </h2>
                  <span className="ab-count-pill">{winners.length} winners</span>
                </div>
                <div className="ab-award-grid">
                  {winners.map((w) => {
                    const coveredCompany = w.companyId ? companyById[w.companyId] : null;
                    return (
                      <article key={w.id} className="ab-award-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                          <span className="ab-award-rank">{w.distinction}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 600 }}>
                            {w.awardBody}
                          </span>
                        </div>

                        <div>
                          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>
                            {w.title}
                          </h3>
                          <div style={{ fontSize: '0.84rem', color: 'var(--ab-blue)', fontWeight: 600 }}>
                            {w.contractor}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 2 }}>
                            {w.location} · {w.category}
                          </div>
                        </div>

                        <p style={{ fontSize: '0.86rem', color: 'var(--ink)', lineHeight: 1.55 }}>
                          {w.summary}
                        </p>

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 10,
                            marginTop: 'auto',
                            paddingTop: 10,
                            borderTop: '1px solid var(--ab-border)',
                            flexWrap: 'wrap',
                          }}
                        >
                          {coveredCompany ? (
                            <Link href={`/company/${coveredCompany.id}`} className="ab-rail-link">
                              {coveredCompany.short} Profile →
                            </Link>
                          ) : (
                            <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                              {w.year} Edition
                            </span>
                          )}
                          <a
                            href={w.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ab-rail-link"
                          >
                            Official source ↗
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      )}
    </div>
  );
}
