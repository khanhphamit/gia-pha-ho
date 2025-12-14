import React from "react";
import './button.scss'

interface ButtonProps {
    label: string,
    primary?: boolean,
    size?: 'medium' | 'small' | 'large',
    backgroundColor?: string,
    onClick?: () => void,
}


export const Button = ({ label, primary=false, backgroundColor, size='medium', onClick, ...props} : ButtonProps) => {
    const mod = primary ? 'button-custom--primary' : 'button-custom--secondary'

    return (
        <button
            className={['button-custom', `button-custom-size-${size}`, mod].join(' ')}
            {...props}
            style={{backgroundColor}}
            onClick={onClick}
        >
            {label}
        </button>
    )
}