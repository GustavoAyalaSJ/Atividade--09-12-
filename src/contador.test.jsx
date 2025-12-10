import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './contador.jsx';

describe('Pesquisa de Validação Lógica', () => {

  test('deve existir o elemento do quadrado (valor 0) e o botão no DOM', () => {
    render(<Counter />);

    const square = screen.getByTestId('counter-square');
    
    const button = screen.getByRole('button', { name: /aumentar valor/i });

    expect(square).toBeInTheDocument();
    expect(square).toHaveTextContent('0');
    expect(button).toBeInTheDocument();
  });

  test('o valor dentro do quadrado deve mudar para 1 após um clique', () => {
    render(<Counter />);

    const button = screen.getByRole('button', { name: /aumentar valor/i });
    const square = screen.getByTestId('counter-square');

    fireEvent.click(button);

    expect(square).toHaveTextContent('1');
  });

  test('o valor deve travar em 10, ignorando cliques excedentes', () => {
    render(<Counter />);

    const button = screen.getByRole('button', { name: /aumentar valor/i });
    const square = screen.getByTestId('counter-square');

    for (let i = 0; i < 15; i++) {
      fireEvent.click(button);
    }

    expect(square).toHaveTextContent('10');
  });

});