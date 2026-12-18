import { motion } from 'motion/react';
import { memo } from 'react';
import { Card } from 'react-bootstrap';
import type { PokemonIndexEntity } from '../../pokedex/state/pokemon-index/pokemon-index.slice';
import PokemonSummaryDetail from './detail/pokemon-summary-detail';
import styles from './pokemon-summary-card.module.scss';

export interface PokemonCardSummaryProps {
  pokemon: PokemonIndexEntity;
  title?: string;
  className?: string;
  onClick?: (pokemonId: number) => void;
  rolloverEffect?: boolean;
}

export const PokemonSummaryCard = memo(function PokemonSummaryCard(props: PokemonCardSummaryProps) {
  const { pokemon, title, className = '', onClick, rolloverEffect } = props;

  return (
    <>
      {title ? <div className={styles['title']}>{title}</div> : null}
      {/* motion's fade, not a CSS animation: the browser restarts those on a card that moves as results reorder. */}
      <Card
        as={motion.div}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        onClick={() => onClick?.(pokemon.id)}
        className={`${styles['container']} ${className} ${rolloverEffect ? styles['rolloverEffect'] : ''}`}
      >
        <PokemonSummaryDetail pokemon={pokemon} />
      </Card>
    </>
  );
});

export default PokemonSummaryCard;
