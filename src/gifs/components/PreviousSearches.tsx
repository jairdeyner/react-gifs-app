import type { FC } from 'react';

interface Props {
  searches: string[];
  onLabelClick?: (term: string) => void;
}

const PreviousSearches: FC<Props> = ({ searches, onLabelClick }) => {
  const handleLabelClick = (term: string) => {
    onLabelClick?.(term);
  };

  return (
    <div className="previous-searches">
      <h2>Búsquedas previas</h2>
      <ul className="previous-searches-list">
        {searches.map(term => (
          <li key={term} onClick={() => onLabelClick && handleLabelClick(term)}>
            {term}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PreviousSearches;
