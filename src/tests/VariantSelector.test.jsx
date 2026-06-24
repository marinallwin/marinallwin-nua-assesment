import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import VariantSelector from '../components/VariantSelector/VariantSelector';

describe('VariantSelector', () => {
    const colors = [
        { name: 'Black', code: '#000000' },
        { name: 'Blue', code: '#2563eb' },
    ];

    const sizes = [
        { size: 'S', stock: 10 },
        { size: 'M', stock: 2 },
        { size: 'L', stock: 0 },
    ];

    it('disables sold out sizes', () => {
        render(
            <VariantSelector
                colors={colors}
                sizes={sizes}
                selectedColor="Black"
                selectedSize="S"
                onColorSelect={() => { }}
                onSizeSelect={() => { }}
            />
        );

        expect(screen.getByText('L (Sold Out)')).toBeDisabled();
    });

    it('shows low stock indicator', () => {
        render(
            <VariantSelector
                colors={colors}
                sizes={sizes}
                selectedColor="Black"
                selectedSize="S"
                onColorSelect={() => { }}
                onSizeSelect={() => { }}
            />
        );

        expect(screen.getByText('M (Low Stock)')).toBeInTheDocument();
    });

    it('calls callback when size is clicked', async () => {
        const handleSizeSelect = vi.fn();

        render(
            <VariantSelector
                colors={colors}
                sizes={sizes}
                selectedColor="Black"
                selectedSize="S"
                onColorSelect={() => { }}
                onSizeSelect={handleSizeSelect}
            />
        );

        await userEvent.click(screen.getByText('M (Low Stock)'));
        expect(handleSizeSelect).toHaveBeenCalledWith('M');
    });
});
