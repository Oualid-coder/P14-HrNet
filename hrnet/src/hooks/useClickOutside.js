import { useEffect } from 'react';

{/*Le hook useClickOutside détecte les clics en dehors d'un élément référencé. Il utilise un useEffect pour ajouter un écouteur d'événements mousedown sur le document. */}

export const useClickOutside = (ref, isOpen, onClose) => {
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isOpen && ref.current && !ref.current.contains(event.target)) {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, ref, onClose]);
};
