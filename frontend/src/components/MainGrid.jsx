import React, { memo } from 'react';
import PropTypes from 'prop-types';
import InteractionStreaks from './InteractionStreaks';
import ClickerCard from './ClickerCard';
import TipJarCard from './TipJarCard';
import QuickPollCard from './QuickPollCard';
import { useTrace } from '../hooks/useTrace';
import { useMedia } from '../hooks/useMedia';

/**
 * Main layout grid for the application.
 * Focused on the interaction cards section.
 */
function MainGrid({
  address,
  stats,
  clicker,
  tipjar,
  quickpoll
}) {
  const isCompact = useMedia('(max-width: 768px)');

  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useTrace('MainGrid', { address, stats, clicker, tipjar, quickpoll, isCompact });
  }
  return (
    <section 
      className={`interaction-section ${isCompact ? 'compact-layout' : ''}`} 
      aria-labelledby="interactions-title"
    >
      <h2 className="section-title" id="interactions-title" aria-label="Available Interactions Dashboard">Interactions</h2>
      <InteractionStreaks totalInteractions={stats.clicks + stats.tips + stats.votes} />
      <div className="cards-container main-interaction-grid ultrawide-safe" role="group" aria-label="Available Interaction Panels">
        <ClickerCard address={address} clicker={clicker} />
        <TipJarCard address={address} tipjar={tipjar} />
        <QuickPollCard address={address} quickpoll={quickpoll} />
      </div>

      <style jsx>{`
        .ultrawide-safe {
          max-width: 1600px;
          margin: 0 auto;
          display: grid;
          gap: 2rem;
          /* Base responsive grid */
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        }

        /* Ultra-wide 21:9 explicit overrides */
        @media (min-width: 1920px) {
          .ultrawide-safe {
            max-width: 2000px;
            grid-template-columns: repeat(3, 1fr);
            gap: 3rem;
            padding: 0 4rem;
          }
          
          .section-title {
            font-size: 2.5rem;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}

MainGrid.propTypes = {
  address: PropTypes.string,
  stats: PropTypes.shape({
    clicks: PropTypes.number.isRequired,
    tips: PropTypes.number.isRequired,
    votes: PropTypes.number.isRequired,
  }).isRequired,
  clicker: PropTypes.shape({
    click: PropTypes.func.isRequired,
    multiClick: PropTypes.func.isRequired,
    ping: PropTypes.func.isRequired,
    isLoading: PropTypes.func.isRequired,
  }).isRequired,
  tipjar: PropTypes.shape({
    tip: PropTypes.func.isRequired,
    handleSelfPing: PropTypes.func.isRequired,
    isLoading: PropTypes.func.isRequired,
  }).isRequired,
  quickpoll: PropTypes.shape({
    vote: PropTypes.func.isRequired,
    createPoll: PropTypes.func.isRequired,
    handlePollPing: PropTypes.func.isRequired,
    isLoading: PropTypes.func.isRequired,
  }).isRequired
};

MainGrid.displayName = 'MainGrid';

export default memo(MainGrid);
