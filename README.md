# projem: doğa temalı çocuk animasyonları

[Remotion](https://www.remotion.dev) ile React kodundan üretilen çocuk animasyonları.

## İlk animasyon: "Ormanda Bir Gün" (20 sn, 1920x1080, 30 fps)

Güneş doğar, ağaçlar büyür, çiçekler açar, kelebek ve kuşlar uçar, yağmur yağar ve gökkuşağı çıkar.

## Kullanım

```bash
npm install
npm run studio   # tarayıcıda canlı önizleme ve düzenleme
npm run render   # videoyu out/ormanda-bir-gun.mp4 olarak üretir
```

## Yapı

- `src/OrmandaBirGun.tsx`: sahne ve zamanlama (hangi saniyede ne olacağı)
- `src/components/`: tekrar kullanılabilir karakterler ve nesneler
  (`Sky`, `Sun`, `Cloud`, `Tree`, `Flower`, `Butterfly`, `Bird`, `Rain`, `Rainbow`, `Caption`)

Yeni bir hikâye için bu bileşenleri farklı sıralarla ve renklerle bir araya getirmek yeterli.
