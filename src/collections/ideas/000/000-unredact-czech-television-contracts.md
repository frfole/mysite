---
id: 000-000-unredact-czech-television-contracts
title: Odhadnutí částek v začerněných smlouvách České televize
createdAt: 2026-11-17
description: Ze znalosti nezačerněných smluv a rozpočtu dojít k hodnotám v začerněných smlouvách a případně určit pravděpodobnost nadhodnocení smluv v České televizi.
---

## Kontext

S projednáváním [Novela z. o České televizi a o Českém rozhlasu](https://www.psp.cz/sqw/text/tiskt.sqw?O=10&CT=231&CT1=0) se zvedla masa lidí, které vadí financování České televize a i samotná existence. Jednou z kritikou je, že v nemalém množství smluv je částka začerněna a právě tyto smlouvy by mohli být za vyšší než normální částky.

Česká televize je na základě [zákona o zvláštních podmínkách účinnosti některých smluv, uveřejňování těchto smluv a o registru smluv (zákon o registru smluv)](https://e-sbirka.gov.cz/sb/2015/340/2025-01-01) povinná zveřejňovat text smluv v [registru smluv](https://smlouvy.gov.cz/).

Dále ČT publikuje svůj rozpočet formou:
- interaktivní: https://www.ceskatelevize.cz/vse-o-ct/interaktivni-rozpocet/
- dokumentu: https://www.ceskatelevize.cz/vse-o-ct/hospodareni-a-financni-situace/rozpocet/

V období 10. listopad 2025 až 9. listopad 2026 bylo zde zveřejněno 4771 smluv z toho 1626 nemělo veřejnou částku. Celková hodnota známých smluv byla přibližně 2,65 mld. Kč.

Z těchto informací lze určit přibližně celkovou hodnotu zbylých smluv na 4 mld. Kč. Reálná částka bude menší, neboť k této hodnotě jsem došel odečtením pouze mzdových nákladů a známých hodnot smluv od nákladů na období září 2025 až září 2026.

Pravděpodobně nemalou částku bude tvořit velké množství malých nákladů a pravidelné platby vyplývající ze smluv.

## Nápad

Teoreticky by mohlo být možné ze známých (myšleno smluv se známou hodnotou) smluv a rozpočtu České televize přibližně odhadnout hodnoty začerněné a následně ověřit, zda by mohlo potenciálně docházet ke korupci.

Možné postupy:
- Predikce hodnot ze smluv pomocí LLM
  1. naučit LLM na smlouvách České televize, které nejsou příliš začerněné
  2. pro zbylé smlouvy určit hodnota
  3. ověřit, jak sedí celkové hodnoty s rozpočtem České televize
- Predikce hodnot ze smluv na základě typických hodnot
  1. analyzovat smlouvy České televize, které nejsou příliš začerněné (určit typickou hodnotu za jednotku)
  2. vypočítat na základě typických hodnot neznámé hodnoty začerněných smluv
  3. ověřit, jak sedí celkové hodnoty s rozpočtem České televize
