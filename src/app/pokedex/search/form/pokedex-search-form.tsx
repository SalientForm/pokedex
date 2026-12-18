import { Form } from 'react-bootstrap';
import styles from './pokedex-search-form.module.scss';

export interface PokedexSearchFormProps {
  searchText: string;
  onSearchTextChange: (searchText: string) => void;
}

export function PokedexSearchForm({ searchText, onSearchTextChange }: PokedexSearchFormProps) {
  return (
    <div className={styles['container']}>
      <Form data-testid='pokedex-search-form'>
        <Form.Group className='d-flex flex-row' controlId='searchText'>
          <Form.Control
            type='text'
            onChange={(event) => onSearchTextChange(event.target.value)}
            placeholder='Enter search text'
            value={searchText}
          />
        </Form.Group>
      </Form>
    </div>
  );
}

export default PokedexSearchForm;
