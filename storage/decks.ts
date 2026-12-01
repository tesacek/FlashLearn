import AsyncStorage from '@react-native-async-storage/async-storage';

export type Karticka = {
    id: string;
    predni: string;
    zadni: string;
};

export type Balicek = {
    id: string;
    nazev: string;
    karticky: Karticka[];
};

export type Vysledek = {
    balicekId: string;
    datum: string;
    spravne: number;
    celkem: number;
};

export async function nactiBalicky(): Promise<Balicek[]> {
    return nactiJson<Balicek[]>('balicky', []);
}

export async function ulozBalicky(balicky: Balicek[]): Promise<void> {
    await AsyncStorage.setItem('balicky', JSON.stringify(balicky));
}

export async function smazBalicek(id: string): Promise<void> {
    const balicky = await nactiBalicky();
    const nove = balicky.filter((b) => b.id !== id);
    await ulozBalicky(nove);
}

export async function ulozVysledek(vysledek: Vysledek): Promise<void> {
    const vysledky = await nactiVysledky();
    vysledky.push(vysledek);
    await AsyncStorage.setItem('vysledky', JSON.stringify(vysledky));
}

export async function nactiVysledky(): Promise<Vysledek[]> {
    return nactiJson<Vysledek[]>('vysledky', []);
}

// Poškozená nebo chybějící data nesmí shodit aplikaci, vrátíme výchozí hodnotu
async function nactiJson<T>(klic: string, vychozi: T): Promise<T> {
    try {
        const data = await AsyncStorage.getItem(klic);
        return data === null ? vychozi : (JSON.parse(data) as T);
    } catch {
        return vychozi;
    }
}
