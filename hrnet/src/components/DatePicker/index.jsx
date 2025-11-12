import DatePicker from 'react-datepicker';
import PropTypes from 'prop-types';
import 'react-datepicker/dist/react-datepicker.css';
import './styles.scss';

function CustomDatePicker({ id, label, value, onChange }) {
    const inputId = `${id}-input`;

    // ✅ 1. Créer la liste des années (100 dernières années)
    const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);

    // ✅ 2. Créer la liste des mois
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    // ✅ 3. NOUVELLE FONCTION : CustomHeader
    // C'est un mini-composant React qui remplace le header par défaut de react-datepicker
    const CustomHeader = ({ date, changeYear, changeMonth }) => (
        <div className="custom-datepicker-header">
            {/* Select pour le mois */}
            <div className="select-wrapper">
                <label htmlFor={`${id}-month`} className="sr-only">Month</label>
                <select
                    id={`${id}-month`}
                    value={date.getMonth()}
                    onChange={(e) => changeMonth(e.target.value)}
                    aria-label="Select month"
                    className="month-select"
                >
                    {months.map((month, index) => (
                        <option key={month} value={index}>
                            {month}
                        </option>
                    ))}
                </select>
            </div>

            {/* Select pour l'année */}
            <div className="select-wrapper">
                <label htmlFor={`${id}-year`} className="sr-only">Year</label>
                <select
                    id={`${id}-year`}
                    value={date.getFullYear()}
                    onChange={(e) => changeYear(e.target.value)}
                    aria-label="Select year"
                    className="year-select"
                >
                    {years.map((year) => (
                        <option key={year} value={year}>
                            {year}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );

    // ✅ 4. Validation des props pour CustomHeader (pour ESLint)
    CustomHeader.propTypes = {
        date: PropTypes.instanceOf(Date).isRequired,
        changeYear: PropTypes.func.isRequired,
        changeMonth: PropTypes.func.isRequired,
    };

    // ✅ 5. Retourner le DatePicker avec le CustomHeader
    return (
        <div className="datepicker" role="group" aria-labelledby={`${id}-label`}>
            <label id={`${id}-label`} htmlFor={inputId}>
                {label}
            </label>

            <DatePicker
                selected={value}
                onChange={onChange}
                id={inputId}
                dateFormat="MM/dd/yyyy"
                placeholderText="Select a date"
                maxDate={new Date()}
                renderCustomHeader={CustomHeader} // ✅ On passe notre CustomHeader ici
                aria-label={label}
                aria-labelledby={`${id}-label`}
                aria-required="true"
            />
        </div>
    );
}

CustomDatePicker.propTypes = {
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    value: PropTypes.instanceOf(Date),
    onChange: PropTypes.func.isRequired,
};

CustomDatePicker.defaultProps = {
    value: null,
};

export default CustomDatePicker;