# მიტანა 🛵

საჭმლის მიტანის მობილური აპლიკაცია, ალტე უნივერსიტეტის ლექციაზე გაკეთებული.
A food delivery mobile app built during a lecture at Alte University.

**Stack:** Expo (React Native) + TypeScript + Expo Router

## რას აკეთებს / Features

- **მთავარი გვერდი:** მიწოდების მისამართი, ძებნა (რესტორანი ან კერძი), კატეგორიები, რესტორნების სია
- **რესტორნის მენიუ:** კატეგორიებად დაყოფილი კერძები, „+“ ღილაკი და რაოდენობის შეცვლა
- **რჩეულები ❤️:** გული რესტორნის ბარათზე და „რჩეულები“ კატეგორია
- **კალათა:** რაოდენობა, ჯამი, მიწოდების საფასური, შეკვეთის გაფორმება
- **პრომოკოდი:** `ALTE10` = −10% პროდუქტებზე (მიწოდებაზე და ჩაის ფულზე არა)
- **ჩაის ფული კურიერს:** 0 / 1 / 2 / 5 ₾
- **შეკვეთის სტატუსი:** სავარაუდო დრო და სტატუსი, რომელიც თავისით იცვლება
  (მიღებულია → მზადდება → კურიერი გზაშია → მიტანილია)

მონაცემები სადემონსტრაციოა (`src/data/restaurants.ts`), სერვერი არ სჭირდება.
The data is demo data, so the app works offline.

## გაშვება / Run it

```bash
npm install
npx expo start
```

შემდეგ დააჭირე `i`-ს iOS სიმულატორისთვის, ან დაასკანერე QR კოდი ტელეფონის **Expo Go** აპით.
Then press `i` for the iOS simulator, or scan the QR code with the **Expo Go** app on your phone.

## შემოწმება / Checks

```bash
npx tsc --noEmit   # typecheck
npx expo lint      # lint
```

GitHub-ზე იგივე შემოწმებები ავტომატურად ეშვება ყოველ push-ზე (`.github/workflows/ci.yml`).
GitHub runs the same checks on every push.

## პროექტის სტრუქტურა / Structure

```
src/
  app/                 ეკრანები (Expo Router: ყოველი ფაილი = ეკრანი)
    _layout.tsx        ნავიგაცია + კალათის Provider
    index.tsx          მთავარი
    restaurant/[id].tsx  რესტორნის მენიუ
    cart.tsx           კალათა
    order.tsx          შეკვეთის სტატუსი
  components/          განმეორებადი UI ნაწილები
  data/restaurants.ts  რესტორნები და მენიუები
  store/cart.tsx       კალათა და შეკვეთა (React Context)
  theme.ts             ფერები და ფორმატირება
```

## დიზაინის რეფერენსები / Design references (Mobbin)

| ეკრანი | რეფერენსები |
|---|---|
| მთავარი | [Glovo](https://mobbin.com/screens/1dbb990b-4170-45a9-81ba-fcc17bf6dcd5), [talabat](https://mobbin.com/screens/eeb16f11-d51e-4833-9ae2-2b50a4794531), [Wolt](https://mobbin.com/screens/8e1ce034-c9df-458f-90f0-3f33a0eb7628) |
| მენიუ | [Glovo](https://mobbin.com/screens/9c340aa3-bd9a-42b4-bc64-33d9e21310d2), [Subway](https://mobbin.com/screens/a872fcd4-407a-4382-94ee-044fbdae8cc0) |
| კალათა | [Glovo](https://mobbin.com/screens/eead2c3d-8190-4c42-9494-b7567b6c8bfa), [Swiggy](https://mobbin.com/screens/3d8572b1-bbc6-4422-b938-f96e7c5c2556) |
| შეკვეთის სტატუსი | [DoorDash](https://mobbin.com/screens/dd74faad-8199-4e5b-b026-ed29f63336b9), [talabat](https://mobbin.com/screens/06aced2d-ab5a-4169-b943-823630279351), [Blue Apron](https://mobbin.com/screens/d1a35bd9-27c7-4dde-b80f-c96699e5a286) |
