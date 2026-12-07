# AIOK

temat: Spiżarnia domowa

Skład zespołu:
-Michał Chomontowski
-Jan Praga
-Daniel Wawrzos

Funkcjonalności:
-dodawanie, usuwanie i edytowanie produktów.
-przypomnienie o końcu terminu ważności.
-przypomnienie o małej ilości produktów.
-kategorie produktów.
-filtracja produktów.
-lista zakupów.

Klasy:

-Produkt:
id: number;
name: string;
category: string;
quantity: number;
unit: string; - jednostka(kg, l, szt.)
expiration: date;
dateAdded: Date;
notes: string; - dodatkowe info.

-Category:
id: number;
name: string;
description: string;

-ShoppingItem:
id: number;
name: string;
quantity: number;
unit: string
isPurchased: boolean;

-Pantry:
id: number;
name: string;
products: Product[];

