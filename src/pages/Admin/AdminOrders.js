import React, { useState, useEffect, useCallback } from 'react';
import { fetchOrders, updateOrderStatus } from '../../api/orderApi';
import './AdminTables.css';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedOrderId, setExpandedOrderId] = useState(null);

    const loadOrders = useCallback(async () => {
        // Не встановлюємо setLoading(true) тут, щоб уникнути миготіння при оновленні
        try {
            const res = await fetchOrders();
            setOrders(res.data);
        } catch (error) {
            console.error("Failed to fetch orders", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadOrders();
    }, [loadOrders]);

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await updateOrderStatus(orderId, newStatus);
            // Викликаємо loadOrders для оновлення списку з сервера
            await loadOrders(); 
            // Можна додати більш витончене повідомлення замість alert
        } catch (error) {
            console.error("Failed to update status for order:", orderId, error);
            alert('Chyba při aktualizaci stavu objednávky.');
        }
    };

    const toggleDetails = (orderId) => {
        setExpandedOrderId(currentId => (currentId === orderId ? null : orderId));
    };

    if (loading) return <p style={{textAlign: 'center', padding: '40px'}}>Načítání objednávek...</p>;

    return (
        <div>
            <div className="admin-header">
                <h2>Správa objednávek</h2>
            </div>

            {orders.length > 0 ? (
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Číslo objednávky</th>
                            <th>Zákazník</th>
                            <th>Datum</th>
                            <th>Částka</th>
                            <th>Stav</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <React.Fragment key={order.id}>
                                <tr onClick={() => toggleDetails(order.id)} className="clickable-row">
                                    <td>{order.order_number}</td>
                                    <td>
                                        {order.customer_name}
                                        <br/>
                                        <small>{order.customer_email}</small>
                                    </td>
                                    <td>{new Date(order.order_date).toLocaleDateString('cs-CZ')}</td>
                                    <td>{parseFloat(order.total_amount).toLocaleString()} Kč</td>
                                    <td>
                                        <select 
                                            value={order.status} 
                                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <option value="pending">Čeká na vyřízení</option>
                                            <option value="paid">Zaplaceno</option>
                                            <option value="shipped">Odesláno</option>
                                            <option value="completed">Dokončeno</option>
                                            <option value="cancelled">Zrušeno</option>
                                        </select>
                                    </td>
                                </tr>
                                {expandedOrderId === order.id && (
                                    <tr className="order-details-row">
                                        <td colSpan="5">
                                            <div className="order-details-content">
                                                <div>
                                                    <strong>Doručovací adresa:</strong>
                                                    <p>{order.shipping_address || 'N/A'}</p>
                                                    <p>{order.shipping_zip} {order.shipping_city}</p>
                                                    <p>{order.shipping_country}</p>
                                                    <br/>
                                                    <strong>Telefon:</strong>
                                                    <p>{order.customer_details_json ? order.customer_details_json.phone : 'N/A'}</p>
                                                    <br/>
                                                    <strong>Způsob platby:</strong>
                                                    <p>{order.payment_method === 'card' ? 'Platba kartou' : 'Hotově'}</p>
                                                </div>
                                                <div>
                                                    <strong>Objednané položky:</strong>
                                                    {order.items && order.items.length > 0 ? (
                                                        <ul>
                                                            {order.items.map((item, index) => (
                                                                <li key={index}>
                                                                    {item.product_name} ({item.quantity} ks)
                                                                    <div className="item-options-admin">
                                                                        {item.size_name && <span>Rozměr: {item.size_name}</span>}
                                                                        {item.cover_name && <span>Potah: {item.cover_name}</span>}
                                                                    </div>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    ) : <p>Žádné položky.</p>}
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>Nebyly nalezeny žádné objednávky.</p>
            )}
        </div>
    );
};

export default AdminOrders;