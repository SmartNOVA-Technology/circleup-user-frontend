'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, ChevronDown, CircleHelp, ClipboardList, HandHelping, LayoutGrid, MessagesSquare, Search, ShieldCheck, X } from 'lucide-react';
import { faqCategories, findFaqs, type FaqFilter } from './faq-data';

const icons = { 'getting-started': BookOpen, workspaces: LayoutGrid, plans: ClipboardList, collaboration: HandHelping, communication: MessagesSquare, privacy: ShieldCheck };

export function FaqBrowser() {
  const searchInput = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FaqFilter>('all');
  const matches = findFaqs(query);
  const filtered = category === 'all' ? matches : matches.filter(item => item.category === category);
  const activeLabel = category === 'all' ? 'All questions' : faqCategories.find(item => item.id === category)?.label;
  const clear = () => { setQuery(''); setCategory('all'); searchInput.current?.focus(); };
  return <>
    <section className="faq-page-hero" aria-labelledby="faq-title">
      <div className="public-shell">
        <nav className="solution-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">FAQs</span></nav>
        <div className="faq-hero-copy">
          <h1 id="faq-title">Good questions.<br/><span>Clear answers.</span></h1>
          <p>Everything you need to know about getting started, coordinating with your circles and making CircleUp work for you.</p>
          <div className="faq-search" role="search" aria-label="Find FAQ answers">
            <Search size={22} aria-hidden="true"/>
            <input ref={searchInput} aria-label="Search frequently asked questions" type="text" value={query} placeholder="Search questions or keywords…" autoComplete="off" onChange={e => {setQuery(e.target.value); setCategory('all');}}/>
            <button hidden={!query} className="faq-search-clear" aria-label="Clear search" type="button" onClick={clear}><X size={19} aria-hidden="true"/></button>
          </div>
          <p className="faq-suggested"><span>Popular:</span>{['Workspaces','Invitations','Tasks','Privacy'].map(term=><button type="button" key={term} onClick={()=>{setQuery(term);setCategory('all');}}>{term}<ArrowUpRight size={13} aria-hidden="true"/></button>)}</p>
        </div>
      </div>
    </section>
    <section className="public-shell faq-directory" aria-label="Frequently asked questions">
      <aside className="faq-topic-panel">
        <h2>Browse by topic</h2>
        <div className="faq-topic-buttons" role="group" aria-label="Filter questions by topic">
          <button type="button" data-category="all" aria-pressed={category==='all'} onClick={()=>setCategory('all')}><span className="faq-topic-icon"><CircleHelp size={20} aria-hidden="true"/></span><span>All questions</span><span className="faq-topic-count">{matches.length}</span></button>
          {faqCategories.map(item=>{const Icon=icons[item.id];return <button key={item.id} type="button" data-category={item.id} aria-pressed={category===item.id} onClick={()=>setCategory(item.id)}><span className="faq-topic-icon"><Icon size={20} aria-hidden="true"/></span><span>{item.label}</span><span className="faq-topic-count">{matches.filter(q=>q.category===item.id).length}</span></button>;})}
        </div>
        <div className="faq-topic-guide"><BookOpen size={23} aria-hidden="true"/><h3>New to CircleUp?</h3><p>See how the platform connects your people, plans and progress.</p><a href="/how-it-works" className="solution-text-link">How it works <ArrowUpRight size={16} aria-hidden="true"/></a></div>
      </aside>
      <div className="faq-results">
        <div className="faq-results-heading"><h2>{activeLabel}</h2><p role="status" aria-live="polite">{filtered.length} {filtered.length===1?'question':'questions'}{query.trim()?' found':''}</p></div>
        <div className="faq-no-results" hidden={filtered.length!==0}><span className="faq-topic-icon"><Search size={27} aria-hidden="true"/></span><h3>No matching questions</h3><p>Try a shorter keyword or browse all topics.</p><button className="button button-primary" type="button" onClick={clear}>Show all questions</button></div>
          {faqCategories.map(item=>{const questions=findFaqs('',item.id);const visible=filtered.filter(q=>q.category===item.id);const Icon=icons[item.id];return <section hidden={!visible.length} className="faq-answer-group" key={item.id} data-faq-group={item.id} aria-labelledby={'faq-topic-'+item.id}>
            <div className="faq-answer-group-heading"><span className="faq-topic-icon"><Icon size={21} aria-hidden="true"/></span><div><h3 id={'faq-topic-'+item.id}>{item.label}</h3><p>{item.description}</p></div></div>
            <div className="faq-list">{questions.map(q=><details hidden={!visible.some(v=>v.id===q.id)} key={q.id} id={q.id} data-faq-item={q.id} data-search={[q.question,q.answer,q.terms??'',item.label].join(' ')}><summary>{q.question}<ChevronDown size={20} aria-hidden="true"/></summary><p>{q.answer}</p></details>)}</div>
          </section>})}
      </div>
    </section>
  </>;
}
