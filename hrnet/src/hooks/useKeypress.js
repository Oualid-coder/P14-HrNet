import { useEffect } from 'react';

{/*useKeyPress détecte lorsqu'une touche spécifique est enfoncée. Il ajoute un écouteur d'événements keydown qui vérifie si la touche pressée correspond à celle spécifiée (key). Si oui, et que la modale est ouverte, il appelle onClose */}

export const useKeypress = (key, isOpen, onClose) => {
    useEffect(() => {
        const handleKeypress = (event) => {
            if (isOpen && event.key === key) {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeypress);
        return () => {
            window.removeEventListener('keydown', handleKeypress);
        };
    }, [key, isOpen, onClose]);
};
