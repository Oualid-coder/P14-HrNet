import React from 'react';
import PropTypes from 'prop-types';
import './styles.scss'; // Import des styles

//nput est un champ de saisie réutilisable. Il affiche un label et un champ de texte. Les props comme id, label, value, onChange, et placeholder permettent de personnaliser le champ. Quand l'utilisateur tape, onChange est déclenché pour gérer la saisie.

/**
 * Input Component
 * 
 * @param {string} id - Identifiant unique de l'input.
 * @param {string} label - Texte pour l'étiquette de l'input.
 * @param {string} type - Type de l'input (par défaut "text").
 * @param {string} value - Valeur actuelle de l'input.
 * @param {function} onChange - Fonction appelée lors d'un changement de valeur.
 * @param {string} placeholder - Texte d'indication .
 */
export default function Input({
    id,
    label,
    type = 'text',
    value,
    onChange,
    placeholder = '',
}) {
    return (
        <div className="input-wrapper">
            {label && <label htmlFor={id} className="input-label">{label}</label>}
            <input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="input-field"
            />
        </div>
    );
}

Input.propTypes = {
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    type: PropTypes.string,
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    placeholder: PropTypes.string,
};


//Input.propTypes définit les types attendus pour les props du composant. Cela aide à s'assurer que les bonnes données sont passées, évite les erreurs de typage