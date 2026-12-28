import { useEffect, useState } from 'react';
import { Card } from 'react-bootstrap';
import { useLocalStorageState } from '../../common/hooks/useLocalStorageState';
import PokedexSearchForm from './form/pokedex-search-form';
import type { PokedexSearchFormModel } from './form/pokedex-search-form.model';
import styles from './pokedex-search.module.scss';
import PokedexSearchResult from './result/pokedex-search-result';

/** The saved search's key in local storage. */
const STORAGE_KEY = '544b1b48-6b94-4663-bbd5-bf518731d41b';
const DEBOUNCE_MS = 250;

export function PokedexSearch() {
  const [formData, setFormData] = useLocalStorageState<PokedexSearchFormModel>(STORAGE_KEY, { searchText: '' });
  // What a stored value holds is not checked by the hook; anything but text starts empty.
  const typedText = typeof formData?.searchText === 'string' ? formData.searchText : '';
  // Starts as the saved search, so its results are the first ones shown.
  const [searchedText, setSearchedText] = useState(typedText.trim());

  // Search once typing pauses, with the text trimmed; the box keeps what was typed, spaces included.
  useEffect(() => {
    const timeout = setTimeout(() => setSearchedText(typedText.trim()), DEBOUNCE_MS);
    return () => clearTimeout(timeout);
  }, [typedText]);

  return (
    <Card className={styles['container']} data-page-part='search'>
      <div className={styles['title']}>Search</div>
      <PokedexSearchForm searchText={typedText} onSearchTextChange={(searchText) => setFormData({ searchText })} />
      <PokedexSearchResult searchText={searchedText} />
    </Card>
  );
}

export default PokedexSearch;
