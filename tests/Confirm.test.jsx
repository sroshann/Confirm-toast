import React from 'react'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { Confirm } from '../src/index.js'

afterEach(() => {
    cleanup()
})

describe('Confirm', () => {
    it('renders the description and Confirm/Cancel buttons', () => {
        render(
            <Confirm
                description="Are you sure you want to delete this item?"
                execution={vi.fn()}
                params="item-123"
                final={vi.fn()}
            />
        )

        expect(
            screen.getByText('Are you sure you want to delete this item?')
        ).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
    })

    it('calls execution(params) and final(false) when Confirm is clicked', () => {
        const execution = vi.fn()
        const final = vi.fn()

        render(
            <Confirm
                description="Proceed with action?"
                execution={execution}
                params="user-42"
                final={final}
            />
        )

        fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))

        expect(execution).toHaveBeenCalledTimes(1)
        expect(execution).toHaveBeenCalledWith('user-42')
        expect(final).toHaveBeenCalledTimes(1)
        expect(final).toHaveBeenCalledWith(false)
    })

    it('calls final(false) and does not call execution when Cancel is clicked', () => {
        const execution = vi.fn()
        const final = vi.fn()

        render(
            <Confirm
                description="Proceed with action?"
                execution={execution}
                params="user-42"
                final={final}
            />
        )

        fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))

        expect(execution).not.toHaveBeenCalled()
        expect(final).toHaveBeenCalledTimes(1)
        expect(final).toHaveBeenCalledWith(false)
    })

    it('applies Tailwind layout and design classes matching the original design', () => {
        const { container } = render(
            <Confirm
                description="Styled toast"
                execution={vi.fn()}
                params=""
                final={vi.fn()}
            />
        )

        const section = container.querySelector('section')
        const popup = section.firstElementChild
        const confirmBtn = screen.getByRole('button', { name: 'Confirm' })
        const cancelBtn = screen.getByRole('button', { name: 'Cancel' })

        expect(section).toHaveClass('absolute', 'top-5', 'flex', 'justify-center', 'w-full', 'h-fit', 'z-10')
        expect(popup).toHaveClass('bg-[#252525]', 'text-white', 'rounded-[10px]')
        expect(confirmBtn).toHaveClass('bg-[red]', 'w-20', 'h-[30px]', 'rounded-[5px]')
        expect(cancelBtn).toHaveClass('bg-[#016BF8]', 'w-20', 'h-[30px]', 'rounded-[5px]')
    })
})
