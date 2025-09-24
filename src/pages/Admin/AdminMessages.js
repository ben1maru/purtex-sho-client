import React, { useState, useEffect, useCallback } from 'react';
import { fetchMessages } from '../../api/contactApi'; // Ми вже створили цю функцію
import './AdminTables.css'; // Використовуємо ті ж самі загальні стилі для таблиць
const AdminMessages = () => {
const [messages, setMessages] = useState([]);
const [loading, setLoading] = useState(true);

const loadMessages = useCallback(async () => {
    setLoading(true);
    try {
        const res = await fetchMessages();
        setMessages(res.data);
    } catch (error) {
        console.error("Failed to fetch messages", error);
  
    } finally {
        setLoading(false);
    }
}, []);

useEffect(() => {
    loadMessages();
}, [loadMessages]);

if (loading) return <p>Načítání zpráv...</p>; 

return (
    <div>
        <div className="admin-header">
            <h2>Zprávy od zákazníků</h2>
        </div>

        {messages.length > 0 ? (
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Datum</th>
                        <th>Jméno</th>
                        <th>E-mail</th>
                        <th>Zpráva</th>
                        <th>Stav</th>
                    </tr>
                </thead>
                <tbody>
                    {messages.map(message => (
                        <tr key={message.id}>
                            <td>{new Date(message.created_at).toLocaleString('cs-CZ')}</td>
                            <td>{message.name}</td>
                            <td><a href={`mailto:${message.email}`}>{message.email}</a></td>
                            <td className="message-cell">{message.message}</td>
                            <td>{message.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        ) : (
            <p>Nebyly nalezeny žádné zprávy.</p> // Не знайдено жодних повідомлень.
        )}
    </div>
);
};
export default AdminMessages;