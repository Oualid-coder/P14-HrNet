import React from 'react';
import './styles.scss';

//crée un menu déroulant. Il affiche un label et une liste d'options. Quand l'utilisateur choisit une option, cela déclenche une fonction onChange

function Dropdown({ id, label, value, onChange, options }) {
    return (
        <div className="dropdown">
            <label htmlFor={id}>{label}</label>
            <select id={id} value={value} onChange={onChange}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default Dropdown;
