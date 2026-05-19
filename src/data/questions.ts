/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question } from '../types';

export const masterQuestionBank: Question[] = [
  // Rock Tales & Mixes
  {
    question: "Which gin is used in the 'Night-Sprout Sour' and what is the menu price?",
    options: ["Gordons Gin | R 75", "Tanqueray Gin | R 85", "Hendricks Gin | R 95", "Gordons Gin | R 100"],
    correct: 0,
    explanation: "Night-Sprout Sour costs R 75 and uses Gordons Gin combined with Lemon & Lime, 1883 Cucumber Syrup, and EEZE Foam."
  },
  {
    question: "What is the exact ingredient combination for a 'TOFFEE APPLE'?",
    options: ["Jameson, Carvo Caramel & Apple Syrup, topped with Appletiser", "Jack Daniels, Carvo Caramel & Apple juice", "Jameson, Apple Syrup & Lemonade", "Carvo Caramel, Apple Purée & Appletiser"],
    correct: 0,
    explanation: "The TOFFEE APPLE (R 100) is a combination of Jameson, Carvo Caramel & Apple Syrup, topped with Appletiser."
  },
  {
    question: "How much does a 'KWETSA' cost, and what gives it its fiery kick?",
    options: ["R 89 | Ginger Beer", "R 98 | SloJo Fiery Ginger", "R 100 | Tabasco Sauce", "R 95 | Fresh Lime & Ginger"],
    correct: 1,
    explanation: "The KWETSA is priced at R 98 and features Jameson, Aperol, 1893 Mango Syrup, SloJo Fiery Ginger, and a fresh squeeze of lime."
  },
  {
    question: "What specific garnish completes a Woodford Reserve 'Old Fashioned'?",
    options: ["Lime wedge & Mint leaf", "Fresh Orange Slice & Maraschino Cherry", "Dehydrated Apple & Cinnamon stick", "Lemon peel twist"],
    correct: 1,
    explanation: "The Old Fashioned (R 100) is garnished with a Fresh Orange Slice & Maraschino Cherry."
  },
  {
    question: "Which of these ingredients is NOT found in a 'CALL ME A CAB'?",
    options: ["Southern Comfort", "Count Pushkin Vodka", "Malibu & Peach Schnapps", "Bacardi Carta Blanca"],
    correct: 3,
    explanation: "CALL ME A CAB contains Southern Comfort, Malibu, Count Pushkin Vodka, and Peach Schnapps with Pineapple & Cranberry juice. It does not use Bacardi."
  },
  {
    question: "What option and upcharge is available for the 'COSMO'?",
    options: ["Upgrade to Grey Goose for an extra 20 bucks", "Upgrade to Belvedere for an extra 30 bucks", "Double up for an extra 15 bucks", "Add extra lime for free"],
    correct: 0,
    explanation: "The menu explicitly highlights under the Cosmo section: 'UPGRADE TO GREY GOOSE FOR AN EXTRA 20 BUCKS'."
  },
  {
    question: "What are the three flavor choices available for a Bossa 'FROZEN DAIQUIRI'?",
    options: ["Strawberry, Mango, Passionfruit", "Strawberry, White Peach & Ginger, Mango & Passionfruit", "Strawberry, Mixed Berry, Passionfruit & Mint", "Strawberry, Lime, Watermelon"],
    correct: 1,
    explanation: "The Frozen Daiquiri (R 90) lists three choices: Strawberry, White Peach & Ginger, and Mango & Passionfruit."
  },
  // Shooters & Combos
  {
    question: "Which ingredients layer up to make a '4X4' shooter?",
    options: ["Kahlúa, Amarula & Cazadores Blanco", "Kahlúa, Butlers Peppermint, Amarula & Stroh Rum", "Chocolate Liqueur, Grenadine & Cream", "Frangelico, Amarula & Cream"],
    correct: 1,
    explanation: "A 4X4 shooter (R 29) contains Kahlúa, Butlers Peppermint, Amarula & Stroh Rum."
  },
  {
    question: "If a customer orders a 'Suitcase' combo shooter, what exactly do you serve them?",
    options: ["2 X Jack Daniels Tennessee & 2 X Roses Passionfruit", "2 X Strawberry Lip & 2 X Tant Sannie Se Melktertjies", "2 X Jägermeister & 2 X Cazadores Reposado", "4 X El Jimador Blanco"],
    correct: 0,
    explanation: "The Suitcase costs R 85 and includes 2 X Jack Daniels Tennessee & 2 X Roses Passionfruit."
  },
  {
    question: "What massive multi-shot combo costs R 255 and consists of 4X El Jimador Blanco, 4X Jägermeister & Red Bull?",
    options: ["JÄGERBOMB", "FLAMING LAMBO", "HAND GRENADE", "HENCHO EN MEXICO"],
    correct: 2,
    explanation: "The HAND GRENADE contains 4X El Jimador Blanco, 4X Jägermeister & Red Bull for R 255."
  },
  // Aperitifs
  {
    question: "What is the proper garnish for a 'Campari Spritz'?",
    options: ["Fresh Orange Slice", "Fresh Grapefruit Slice", "Lemon Wheel", "Mint Sprig & Lime"],
    correct: 1,
    explanation: "The Campari Spritz (R 98) is garnished with a Fresh Grapefruit Slice, whereas the Aperol Spritz uses an Orange Slice."
  },
  {
    question: "What ingredients form the base of the 'Sunrise Mimosa'?",
    options: ["Orange Juice, Durbanville Hills Sparkling & Martini Rosso", "Orange Juice & Durbanville Hills Sparkling only", "Grapefruit Juice, Zonin Prosecco & Aperol", "Orange Juice, Zonin Prosecco & Triple Sec"],
    correct: 0,
    explanation: "The Sunrise Mimosa (R 69) blends Orange Juice, Durbanville Hills Sparkling, and sinks Martini Rosso to make the layer."
  },
  {
    question: "What ingredients make up the 'Apertivo Margarito' (R 95)?",
    options: ["El Jimador Blanco Tequila, Martini Bianco, Triple Sec, Fresh Lime Juice & Zonin Prosecco", "Olmeca Silver, Triple Sec, Lime & Sprite", "Cazadores Reposado, Martini Rosso, Triple Sec & Soda", "El Jimador Blanco, Aperol, Lime Juice & Lemonade"],
    correct: 0,
    explanation: "Apertivo Margarito combines El Jimador Blanco, Martini Bianco, Triple Sec, Fresh Lime Juice, and is topped with Zonin Prosecco."
  },
  {
    question: "What components are in a standard Bossa 'Negroni'?",
    options: ["Bombay Sapphire, Martini Rosso, Campari, Orange Zest", "Gordon's Gin, Martini Bianco, Aperol, Lime Zest", "Tanqueray, Martini Rosso, Bitters, Cherry", "Bombay Sapphire, Triple Sec, Campari, Lemon"],
    correct: 0,
    explanation: "The Negroni (R 79) contains equal parts Bombay Sapphire, Martini Rosso, and Campari, garnished with rustic orange zest."
  },
  // GoodTimes Cocktails
  {
    question: "What rum and mixers comprise the 'Pina Colada'?",
    options: ["Bacardi Carta Blanca & Malibu blended with SloJo Pina Colada Mix", "Captain Morgan & Malibu with Pineapple Juice", "Bacardi & Coconut Milk shaken with Pineapple", "Malibu & Piña Purée built over ice"],
    correct: 0,
    explanation: "The Piña Colada (R 99) uses a combination of Bacardi Carta Blanca and Malibu blended smooth with SloJo Piña Colada Mix."
  },
  {
    question: "Which of the following is NOT an option for the Espresso Martini (R 75)?",
    options: ["Vanilla – Shanky’s Whip", "Carvo Caramel & Brown Sugar Rum", "Frangelico – Roasted Hazelnut & Chocolate Rim", "Kahlúa – Salted Caramel Flavour"],
    correct: 3,
    explanation: "The menu options for Espresso Martini are explicitly Vanilla (Shanky's), Carvo Caramel, or Frangelico. Kahlúa is not listed as a menu modifier here."
  },
  {
    question: "What distinct color-mutating ingredients build 'The Hulk' (R 89)?",
    options: ["Bacardi Carta Blanca, Butlers Strawberry, Butlers Blue & Fresh Orange Juice", "Smirnoff Vodka, Blue Caracao, Banana Liqueur & Pineapple juice", "Bacardi, Peppermint Liqueur, Triple Sec & Lemonade", "Count Pushkin Vodka, Butlers Blue, Mango juice"],
    correct: 0,
    explanation: "The Hulk uses Bacardi Carta Blanca, Butlers Strawberry, Butlers Blue, and Fresh Orange Juice to generate its vibrant color matrix."
  },
  {
    question: "What are the white spirit and mixer specs for a 'Long Island Ice Tea'?",
    options: ["5 White Spirits, Lemon & Lime Juice, topped with Coke", "4 White Spirits, Lime, topped with Lemonade", "5 White Spirits, Cranberry Juice, topped with Red Bull", "Vodka, Gin, Rum, Triple Sec, topped with Coke"],
    correct: 0,
    explanation: "The standard Long Island Ice Tea costs R 79 and features 5 white spirits, lemon & lime juice, topped with Coca-Cola."
  },
  // GoodTimes Jars
  {
    question: "What premium energy drinks are built into the 'Apricot Mojito Bull' Jar?",
    options: ["Red Bull Apricot & Strawberry Edition", "Red Bull Watermelon & Original", "Red Bull Sugarfree & Apricot", "Red Bull Apricot Edition only"],
    correct: 0,
    explanation: "The Apricot Mojito Bull (R 89) uses a double shot of Bacardi Carta Blanca, lime, mint, and is topped with both Red Bull Apricot & Strawberry Editions."
  },
  {
    question: "What is the formulation for 'The Papple' GoodTimes Jar?",
    options: ["Double Bacardi Carta Blanca, Green Apple Syrup, Pineapple Juice & Pineapple Wedge", "Double Jameson, Apple Syrup, Appletiser", "Double Bacardi, Apple Purée, Cranberry Juice", "Double Malibu, Apple Syrup, Pineapple Juice"],
    correct: 0,
    explanation: "The Papple (R 89) consists of a double pour of Bacardi Carta Blanca Rum with Green Apple Syrup and Pineapple Juice."
  },
  // Glorious Gins
  {
    question: "Which gin build features black pepper and Tabasco sauce?",
    options: ["The Coke Whisperer", "Must Crave", "Red Revelation", "Ultimate Bombay"],
    correct: 0,
    explanation: "The Coke Whisperer (R 75/R 100) uses Tanqueray Classic, Schweppes Tonic, 1883 Cucumber Syrup, fresh cucumber, black pepper, and Tabasco."
  },
  {
    question: "What mixer is specifically paired with 'Tanqueray Blackcurrant' in a Royale Flush?",
    options: ["Schweppes Lemonade OR Tonic Water", "Schweppes Pink Tonic", "Schweppes Grapefruit Tonic", "Sprite Zero"],
    correct: 0,
    explanation: "The Royale Flush (R 65/R 95) pairs Tanqueray Blackcurrant with either Schweppes Lemonade OR Tonic Water, garnished with mixed berries and mint."
  }
];
