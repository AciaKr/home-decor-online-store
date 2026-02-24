# Home Decor

**Home Decor** - интернет-магазин по продаже растений и аксессуаров к ним на базе Angular.\
Функционал заказа товара через корзину, добавления в избранное и личного кабинета.

<img width="400" alt="Каталог Home Decor" src="https://github.com/user-attachments/assets/988f2d12-d0e1-49ea-8a4d-d604e42993d6" />
<img width="400" alt="Корзина Home Decor" src="https://github.com/user-attachments/assets/e0aaba87-31d2-4984-942d-b0ee26f3e67e" />
<img width="400" alt="Личный кабинет Home Decor" src="https://github.com/user-attachments/assets/040cd88c-9828-42cf-a0c7-f0ab6a017f4f" />

#### Функциональные особенности

- каталог товаров с категориями и отдельными страницами товара;
- функционал регистрации и логина (через токены) с валидацией;
- добавление/удаление товара в категории/странице товара/корзине;
- добавление/удаление в избранное в категории/странице товара/корзине;
- реализация фильтрации и сортировки на страницах каталога;
- пагинация по страницам каталога;
- подсчет общей суммы заказа с учетом доставки;
- реализация личного кабинета с информацией и историей заказов;
- деление js-кода на модули и классы;
- работа с асинхронными HTTP-запросами.


#### Технологии

Front-end:
- HTML5,
- CSS 3,
- TypeScript,
- Angular 16 (Routing, Forms, RxJS).

Libraries:
- Angular material,
- слайдер (owl-carousel-o).

Back-end:
- готовый backend,
- MongoDB.


## Getting Started

This project has backend and frontend folder and the MongoDB databases.

### Installing the Mongod server
1. Download the MongoDB zip archive from the official website `https://www.mongodb.com/try/download/community`. 
2. Unzip the archive package into the `C:\mongodb` folder. 
3. Create a directory on your hard drive to store the MongoDB databases.\
In Windows, MongoDB stores databases in the `C:\data\db` path by default, so if you are using Windows, you need to create the corresponding directory.\
If you need to use a different path to the files, you can specify it when starting MongoDB with the `--dbpath` flag. 
4. Start the MongoDB server. \
The server is represented by the mongod application, which is located in the `bin` directory in the server folder.\
To do this, launch the terminal/command line and enter the appropriate commands there `mongod`.\
For Windows: The command line will display a series of service information, for example, that the server is running on localhost on port `27017`.

### Steps to run the project:
1. Clone our project with the command `git clone https://github.com/AciaKr/home-decor-online-store.git`
2. Go to the *backend folder* by executing `cd backend`
3. Install all dependencies by running `npm i`
4. Run `npm install -g migrate-mongo`
5. Run `migrate-mongo up`
6. To start the project run `npm start`
7. Go to the *frontend folder* by executing `cd frontend`
8. Install all dependencies by running `npm i`
9. Start running the build by executing `npm start`
10. Open your browser on http://localhost:4200/
