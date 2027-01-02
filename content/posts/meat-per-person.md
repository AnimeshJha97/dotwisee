---
title: "Meat Eaten per Person by Country (2027 Update)"
date: "2026-12-25"
updated: "2027-01-02"
summary: "The world had 44.7 kg of meat per person in 2024, almost twice the 23.0 kg of 1961. Among the 30 most populous countries, the range runs from 124.4 kg to 3.4 kg."
scene: "grill"
poster: "Who Eats the Most Meat?"
tags: ["people", "countries"]
region: "global"
kind: "history"
dataYear: 2024
checked: "2027-01-02"
sources: ["https://ourworldindata.org/grapher/meat-supply-per-person", "https://ourworldindata.org/grapher/per-capita-meat-consumption-by-type-kilograms-per-year", "https://www.fao.org/faostat/en/#data/FBS"]
related: ["world-food-prices", "adult-obesity", "wheat-per-hectare"]
faq:
  - q: "Which country eats the most meat?"
    a: "Tonga has the most meat per person, at 160.9 kg in 2024, followed by Macao (126.0 kg) and the United States (124.4 kg)."
  - q: "What is the most eaten meat in the world?"
    a: "Poultry is the world's most common meat, at 17.4 kg per person in 2024. It has been in first place since 2017."
---

The world had 44.7 kg of meat for every person in 2024, a record and almost twice the 23.0 kg of 1961. Among the 30 most
populous countries, the United States has the most (124.4 kg),
about 37 times as much as the Democratic Republic of Congo (3.4 kg).

```chart
type: bar
title: "Meat per person, 2024"
subtitle: "Kilograms per person per year, the 30 most populous countries (no fish or seafood)"
suffix: " kg"
decimals: 1
highlight: []
source: "FAO via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/meat-supply-per-person"
data:
  - ["United States", 124.4]
  - ["Brazil", 89.8]
  - ["South Korea", 86.3]
  - ["United Kingdom", 85.3]
  - ["France", 83.8]
  - ["Mexico", 82.7]
  - ["Russia", 81.4]
  - ["Italy", 74.4]
  - ["China", 70.7]
  - ["Germany", 70.5]
  - ["Colombia", 64.2]
  - ["Vietnam", 63.3]
  - ["South Africa", 61.2]
  - ["Japan", 60.8]
  - ["Turkey", 49.7]
  - ["Philippines", 38.1]
  - ["Iran", 30.9]
  - ["Egypt", 30.5]
  - ["Thailand", 24.8]
  - ["Pakistan", 22.8]
  - ["Myanmar", 22.4]
  - ["Indonesia", 18.5]
  - ["Sudan", 17.5]
  - ["Tanzania", 15.7]
  - ["Kenya", 11.2]
  - ["India", 8.0]
  - ["Nigeria", 7.3]
  - ["Ethiopia", 6.8]
  - ["Bangladesh", 4.5]
  - ["Democratic Republic of Congo", 3.4]
```

```chart
type: line
title: "Which meat the world eats, 1961–2024"
subtitle: "Kilograms per person per year, world average"
decimals: 1
source: "FAO via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/per-capita-meat-consumption-by-type-kilograms-per-year"
x: [1961, 1962, 1963, 1964, 1965, 1966, 1967, 1968, 1969, 1970, 1971, 1972, 1973, 1974, 1975, 1976, 1977, 1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024]
series:
  - name: "Poultry"
    values: [2.9, 2.9, 3.0, 3.1, 3.2, 3.4, 3.5, 3.6, 3.8, 4.0, 4.1, 4.3, 4.4, 4.5, 4.5, 4.7, 4.9, 5.2, 5.5, 5.7, 5.9, 6.0, 6.1, 6.1, 6.2, 6.5, 6.9, 7.2, 7.2, 7.5, 7.8, 8.0, 8.4, 8.7, 9.2, 9.3, 9.7, 10.0, 10.3, 10.7, 10.9, 11.3, 11.4, 11.7, 11.9, 12.2, 12.7, 13.1, 13.3, 13.7, 14.1, 14.3, 14.5, 14.6, 14.9, 15.2, 15.3, 15.8, 16.4, 16.8, 16.4, 16.7, 16.9, 17.4]
  - name: "Pork"
    values: [8.0, 8.2, 8.7, 8.7, 9.2, 9.4, 9.6, 9.6, 9.3, 9.4, 10.1, 10.4, 10.3, 10.3, 10.1, 10.0, 10.0, 10.5, 11.3, 11.7, 11.6, 11.4, 11.6, 11.8, 12.2, 12.0, 12.3, 12.8, 12.8, 12.8, 12.8, 12.9, 13.0, 13.2, 13.2, 13.1, 13.0, 13.6, 13.7, 13.8, 13.7, 13.9, 14.2, 14.0, 14.1, 14.3, 14.6, 14.8, 14.9, 15.2, 14.8, 14.8, 14.9, 15.0, 15.2, 15.2, 15.2, 15.2, 14.8, 13.2, 14.4, 15.2, 15.0, 14.8]
  - name: "Beef and buffalo"
    values: [9.3, 9.6, 9.9, 9.8, 9.8, 10.1, 10.4, 10.6, 10.7, 10.7, 10.4, 10.3, 10.2, 10.6, 11.0, 11.3, 11.2, 11.1, 10.6, 10.5, 10.4, 10.2, 10.2, 10.3, 10.3, 10.5, 10.3, 10.2, 10.2, 10.2, 10.1, 9.7, 9.5, 9.5, 9.4, 9.4, 9.4, 9.4, 9.4, 9.3, 9.0, 9.2, 9.1, 9.1, 9.2, 9.3, 9.4, 9.3, 9.2, 9.2, 9.0, 9.0, 9.0, 9.3, 9.0, 9.0, 9.0, 9.2, 9.2, 9.2, 9.3, 9.2, 9.1, 9.4]
  - name: "Sheep and goat"
    values: [1.9, 1.9, 1.9, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.7, 1.6, 1.6, 1.6, 1.6, 1.5, 1.6, 1.5, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.6, 1.7, 1.7, 1.7, 1.8, 1.7, 1.7, 1.7, 1.8, 1.8, 1.8, 1.9, 1.8, 1.8, 1.8, 1.8, 1.8, 1.9, 2.0, 2.0, 2.0, 2.0, 2.1, 2.1, 2.1, 2.2, 2.2, 2.3, 2.3]
  - name: "Other meat"
    values: [0.9, 0.9, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.8, 0.8, 0.8, 0.8, 0.7, 0.8, 0.8, 0.8, 0.9, 0.9, 0.9, 0.9, 0.9, 1.0, 0.9, 0.9, 0.9, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8]
```

```chart
type: line
title: "Meat per person by region, 1961–2024"
subtitle: "Kilograms per person per year"
decimals: 1
source: "FAO via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/meat-supply-per-person"
x: [1961, 1962, 1963, 1964, 1965, 1966, 1967, 1968, 1969, 1970, 1971, 1972, 1973, 1974, 1975, 1976, 1977, 1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024]
series:
  - name: "North America"
    values: [72.9, 73.4, 75.4, 77.6, 75.7, 77.6, 80.1, 81.0, 80.8, 82.4, 83.7, 83.0, 78.1, 81.5, 79.2, 84.2, 84.2, 82.7, 82.2, 83.8, 84.0, 82.1, 84.1, 83.9, 84.6, 84.6, 84.6, 86.2, 84.6, 84.4, 85.7, 87.6, 87.0, 89.3, 88.6, 88.2, 88.5, 92.1, 94.9, 94.3, 94.1, 96.6, 95.4, 97.3, 97.2, 97.7, 98.1, 96.5, 94.2, 94.5, 92.8, 91.9, 91.9, 91.4, 92.8, 94.0, 94.9, 98.0, 100.2, 100.8, 98.5, 100.1, 101.4, 103.4]
  - name: "Oceania"
    values: [99.5, 107.1, 106.1, 106.9, 102.6, 100.7, 98.0, 101.5, 107.0, 101.1, 106.0, 109.6, 104.9, 91.6, 119.0, 125.1, 115.9, 122.6, 105.4, 104.4, 101.9, 104.5, 97.9, 100.2, 104.7, 106.9, 105.8, 103.9, 102.1, 106.5, 103.8, 103.3, 104.2, 102.6, 105.5, 102.4, 100.9, 103.4, 104.6, 102.9, 103.4, 104.5, 110.4, 103.2, 109.8, 106.7, 115.9, 108.5, 106.3, 99.6, 102.3, 101.0, 99.4, 99.0, 98.8, 101.5, 95.5, 94.6, 93.9, 96.5, 90.3, 94.0, 94.2, 98.1]
  - name: "South America"
    values: [38.7, 38.7, 38.3, 35.8, 36.3, 37.4, 37.9, 39.5, 40.5, 40.0, 37.0, 36.8, 37.4, 39.5, 41.2, 42.1, 42.3, 44.3, 45.1, 46.2, 46.1, 43.4, 42.4, 41.7, 43.1, 45.1, 45.7, 45.8, 46.7, 47.0, 49.6, 50.7, 52.8, 55.7, 59.9, 60.2, 61.5, 61.8, 64.9, 66.4, 65.2, 65.0, 65.1, 66.7, 64.2, 67.7, 70.3, 74.6, 73.5, 76.8, 79.5, 79.9, 82.2, 83.6, 84.1, 82.6, 84.1, 85.5, 85.1, 84.4, 81.3, 82.2, 79.4, 81.6]
  - name: "Europe"
    values: [47.2, 49.2, 50.2, 48.1, 51.7, 53.0, 54.8, 56.4, 56.6, 58.5, 61.0, 62.8, 64.2, 65.9, 67.7, 67.5, 68.0, 70.2, 71.9, 72.4, 71.7, 71.1, 72.8, 73.5, 74.2, 74.9, 77.3, 78.7, 78.7, 79.5, 76.3, 75.7, 73.8, 71.8, 70.9, 71.1, 69.6, 71.9, 69.8, 69.9, 71.0, 72.7, 73.0, 72.3, 72.9, 73.6, 75.8, 76.7, 76.3, 77.2, 76.8, 78.1, 77.7, 76.2, 76.9, 77.1, 77.3, 78.5, 77.5, 77.0, 77.1, 77.7, 77.5, 78.9]
  - name: "World"
    values: [23.0, 23.6, 24.3, 24.2, 24.9, 25.5, 26.1, 26.4, 26.4, 26.7, 27.2, 27.6, 27.3, 27.8, 28.0, 28.4, 28.5, 29.1, 29.7, 30.2, 30.1, 29.9, 30.2, 30.5, 31.0, 31.3, 32.0, 32.6, 32.6, 32.9, 33.0, 33.1, 33.3, 33.8, 34.3, 34.2, 34.6, 35.5, 35.9, 36.4, 36.2, 36.9, 37.3, 37.4, 37.7, 38.4, 39.4, 40.0, 40.0, 40.9, 40.7, 40.9, 41.2, 41.8, 42.0, 42.3, 42.4, 43.0, 43.3, 42.2, 43.1, 44.2, 44.1, 44.7]
  - name: "Asia"
    values: [5.4, 5.8, 6.6, 7.3, 7.7, 8.1, 8.2, 8.2, 8.1, 8.1, 8.6, 9.0, 9.1, 9.1, 9.2, 9.2, 9.4, 9.9, 10.9, 11.4, 11.8, 12.2, 12.5, 13.1, 13.8, 14.2, 14.9, 15.7, 16.1, 16.6, 17.4, 18.8, 19.6, 20.6, 21.5, 21.4, 22.3, 23.0, 23.5, 24.5, 24.3, 24.9, 25.7, 25.8, 26.5, 27.3, 28.1, 28.9, 29.7, 30.4, 30.2, 30.4, 30.9, 32.2, 32.3, 33.0, 33.1, 33.5, 34.1, 32.6, 34.9, 36.6, 36.9, 37.2]
  - name: "Africa"
    values: [13.5, 13.1, 13.0, 13.1, 13.2, 13.4, 13.5, 13.7, 13.9, 13.7, 13.5, 13.5, 13.3, 13.0, 13.1, 13.4, 13.7, 14.1, 14.0, 14.4, 14.4, 14.6, 14.6, 14.6, 14.6, 14.4, 14.3, 14.2, 14.2, 14.5, 14.5, 14.6, 14.1, 14.2, 14.3, 14.2, 14.7, 14.5, 15.0, 15.3, 14.9, 15.3, 15.5, 15.8, 16.2, 16.5, 17.1, 17.2, 17.3, 17.0, 17.1, 17.0, 17.3, 17.9, 17.6, 17.1, 17.1, 17.4, 17.2, 17.2, 17.5, 17.1, 17.2, 17.8]
```

- Poultry explains most of the rise. It went from 2.9 kg per person in 1961 to 17.4 kg in 2024, and has been the world's most common meat since 2017.
- Beef has barely moved: 9.3 kg per person in 1961 and 9.4 kg in 2024. Its share of all meat fell from 40.6% to 21.0%.
- Asia grew the fastest, almost sevenfold, from 5.4 kg to 37.2 kg per person. Africa went from 13.5 kg to 17.8 kg.
- Half of these 30 countries are above the world average and half are below it.
- Counting all 181 countries and territories with data, Tonga (160.9 kg), Macao (126.0 kg) and the United States (124.4 kg) come first.

## Who eats more, and who eats less

```chart
type: bar
title: "How meat per person has changed since 2000"
subtitle: "Change in kilograms per person a year, 2000 to 2024"
unit: " kg"
highlight: []
source: "FAO via Our World in Data"
sourceUrl: "https://ourworldindata.org/grapher/meat-supply-per-person"
data:
  - ["Russia", 41.5]
  - ["South Korea", 39.5]
  - ["Vietnam", 38.6]
  - ["Turkey", 28.4]
  - ["Colombia", 28.4]
  - ["Mexico", 26.8]
  - ["China", 26.3]
  - ["South Africa", 21.6]
  - ["Nigeria", -1.0]
  - ["Kenya", -1.3]
  - ["Thailand", -1.6]
  - ["Italy", -13.8]
  - ["Germany", -14.0]
  - ["France", -15.8]
```

Since 2000 the biggest jumps are in countries where incomes rose quickly. Russia went from 39.9 kg to 81.4 kg, South Korea from 46.8 kg to 86.3 kg and
Vietnam from 24.7 kg to 63.3 kg. China went from 44.4 kg to 70.7 kg, and because it has so many people, that is a large part of the world's rise.

Some rich countries have gone the other way. France fell from 99.6 kg to 83.8 kg, Germany from 84.5 kg to 70.5 kg and Italy from 88.2 kg to 74.4 kg.
The United States has hardly changed, at 123.0 kg then and 124.4 kg now. Falls in Nigeria (8.3 kg to 7.3 kg) and Kenya (12.5 kg to 11.2 kg)
are different: people there had little meat to begin with.

## Is India the exception?

India had 8.0 kg per person in 2024, about a fifth of the world average. That is twice its 3.9 kg of 2000, but it is still one of the lowest figures of any
large country. Ethiopia (6.8 kg) and Bangladesh (4.5 kg) are lower. Income explains part of this, and food customs explain part of it too.
Pakistan, next door, has 22.8 kg.

## How we made this

The numbers are food balance estimates from the Food and Agriculture Organization of the United Nations (FAO), as published by Our
World in Data and downloaded on 25 December 2026. 2024 is the latest year available. We picked the 30 countries with the largest
populations in 2024. The second chart splits the world total into five kinds of meat, and we checked that they add up to it.

These figures show how much meat is available to eat, not what people put on their plates. FAO starts from
production, adds imports, and takes away exports and other uses, then divides by population. The weight includes bones,
and food thrown away at home is still counted, so people really eat less than this. Figures for very small places and for countries with weak
farm statistics are less certain. FAO also changed its method for the years from 2010 on, so small changes around then may come from
the method and not from diets. All figures were calculated and rounded in code, in `data/meat-per-person/`.

FAO and Our World in Data both publish this data under the CC BY 4.0 licence. Citation: FAO. 2026. FAOSTAT: Food Balances. FAO does not endorse this post.
