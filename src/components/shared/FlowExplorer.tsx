import { revealResult } from "../../utils/revealResult";
import { useId, useState } from 'react';
import type { CSSVars, FlowNode } from '../../types';
import { Icon } from './Icons';
import { TechLogo } from './TechLogo';

interface FlowExplorerProps {
  nodes: FlowNode[];
  label: string;
  initialId?: string;
  accent?: string;
  squareCardsOnMobile?: boolean;
}

export function FlowExplorer({ nodes, label, initialId, accent, squareCardsOnMobile }: FlowExplorerProps) {
  const detailId = useId();
  const [selectedId, setSelectedId] = useState<string>(initialId ?? nodes[0]?.id ?? '');
  const selected = nodes.find((node) => node.id === selectedId) ?? nodes[0];

  if (!selected) return null;

  const style = accent ? ({ '--p-accent': accent } as CSSVars) : undefined;

  return (
    <div className="flow" style={style}>
      <p className="flow-hint mb-[.9rem] text-[.9rem] text-[var(--muted)]">Clique em cada etapa para ver os detalhes.</p>

      <ol className={squareCardsOnMobile ? 'flow-track flow-track-square' : 'flow-track'} aria-label={label}>
        {nodes.map((node, index) => (
          <li className="flow-item" key={node.id}>
            <button
              type="button"
              className="flow-node"
              aria-pressed={node.id === selected.id}
              aria-controls={detailId}
              onClick={() => { setSelectedId(node.id); revealResult(() => document.getElementById(detailId)); }}
            >
              <span className="font-[family-name:var(--font-mono)] text-[.72rem] text-[var(--muted)]" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="flow-visual" aria-hidden="true">
                {node.tech.length > 0 ? (
                  node.tech.slice(0, 3).map((tech) => <TechLogo key={tech} tech={tech} size={22} decorative />)
                ) : (
                  <span className="flow-icon">
                    <Icon name={node.icon} size={22} />
                  </span>
                )}
              </span>
              <span className="text-base font-bold leading-[1.2]">{node.name}</span>
              <span className="text-[.8rem] leading-[1.3] text-[var(--muted)]">{node.role}</span>
            </button>
            {index < nodes.length - 1 && (
              <span className="flow-link" aria-hidden="true">
                <i />
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className="flow-detail" id={detailId} aria-live="polite">
        <div className="flow-detail-inner" key={selected.id}>
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[.78rem] tracking-[.04em] uppercase text-[var(--muted)]">
              {selected.name} · {selected.role}
            </p>
            <p className="flow-title">{selected.title}</p>
            <p className="mt-[.6rem] text-[var(--ink-soft)]">{selected.description}</p>
          </div>
          <ul className="flow-points grid content-start gap-[.65rem]">
            {selected.points.map((point) => (
              <li key={point}>
                <Icon name="check" size={18} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
