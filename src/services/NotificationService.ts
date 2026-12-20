import type { Product } from "../types/Product";

export interface Notification {
    id: number;
    message: string;
    type: "error" | "warning";
}

export function generateNotifications(products: Product[]): Notification[] {

    const notifications: Notification[] = [];

    products.forEach(product => {

        // Sprawdzanie ilosci produktu
        if (product.quantity === 0) {
            notifications.push({
                id: product.id,
                message: `${product.name} - brak produktu`,
                type: "error"
            });
        }
        else if (product.quantity <= product.minQuantity) {
            notifications.push({
                id: product.id,
                message: `${product.name} - mala ilosc produktu`,
                type: "warning"
            });
        }

        // Sprawdzanie terminu waznosci
        const dzisiaj = new Date();
        const termin = new Date(product.expiration);

        dzisiaj.setHours(0, 0, 0, 0);
        termin.setHours(0, 0, 0, 0);

        const dni = Math.ceil(
            (termin.getTime() - dzisiaj.getTime()) /
            (1000 * 60 * 60 * 24)
        );

        if (dni < 0) {
            notifications.push({
                id: product.id,
                message: `${product.name} - produkt przeterminowany`,
                type: "error"
            });
        }
        else if (dni <= 3) {
            notifications.push({
                id: product.id,
                message: `${product.name} - termin waznosci za ${dni} dni`,
                type: "warning"
            });
        }

    });

    return notifications;
}