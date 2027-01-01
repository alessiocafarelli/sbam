# Sbam volley

Pallavolo a fumetti, 12 albi. Funziona anche senza internet.

## Metterlo online

1. Crea un repository nuovo su GitHub, pubblico, per esempio `sbam-volley`.
2. Estrai lo zip e carica i file nel repository, non la cartella: `index.html` deve stare al primo livello.
3. Settings, Pages, Branch: `main`, cartella `/ (root)`, Save.
4. Apri `https://TUONOME.github.io/sbam-volley/`.

## Giocare offline

1. Apri il gioco una volta con internet.
2. Android, Chrome: menu, Aggiungi a schermata Home.
3. iPhone, Safari: Condividi, Aggiungi alla schermata Home. Poi aprilo una volta dall'icona, ancora con internet.
4. Da lì parte anche senza rete.

## Salvataggio

Resta sul dispositivo. Per spostarlo: menu, Salvataggio, Copia il mio codice. Nell'altra copia: incolla e premi Carica.

## Siti permessi
`index.html` ha una Content-Security-Policy: girano solo i suoi script (riconosciuti dall'impronta) e si contattano solo i siti elencati. Dopo ogni modifica agli script dentro `index.html` lanciare `python3 csp.py`, altrimenti l'app resta bianca. I siti permessi sono in `csp.py`.
