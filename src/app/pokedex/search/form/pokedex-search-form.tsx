import { useLocalStorageState } from '../../../common/hooks/useLocalStorageState';
import type { PokedexSearchFormModel } from './pokedex-search-form.model';
import styles from './pokedex-search-form.module.scss';
import { Form } from 'react-bootstrap';
import { useEffect } from 'react';

export interface PokedexSearchFormProps {
  handlePokemonSearch: (searchText: string) => void;
}

const componentGuid = '544b1b48-6b94-4663-bbd5-bf518731d41b';
const debounceTime = 250;

export function PokedexSearchForm(props: PokedexSearchFormProps) {
  const [formData, setFormData] = useLocalStorageState<PokedexSearchFormModel>(componentGuid, { searchText: '' });
  // What a stored value holds is not checked by the hook; anything but text starts empty.
  const searchText = typeof formData?.searchText === 'string' ? formData.searchText : '';
  const updateFormData = (formUpdateData: Partial<PokedexSearchFormModel>) => {
    setFormData({ searchText, ...formUpdateData });
  };
  const { handlePokemonSearch } = props;

  // Search once typing pauses, with the text trimmed; the box keeps what was typed, spaces included.
  useEffect(() => {
    const timeout = setTimeout(() => handlePokemonSearch(searchText.trim()), debounceTime);
    return () => clearTimeout(timeout);
  }, [searchText, handlePokemonSearch]);

  return (
    <div className={styles['container']}>
      <Form data-testid='pokedex-search-form'>
        <Form.Group className='d-flex flex-row' controlId='searchText'>
          <Form.Control
            type='text'
            onChange={(event) => {
              updateFormData({ searchText: event.target.value });
            }}
            placeholder='Enter search text'
            value={searchText}
          />
        </Form.Group>
      </Form>
    </div>
  );
}

export default PokedexSearchForm;
