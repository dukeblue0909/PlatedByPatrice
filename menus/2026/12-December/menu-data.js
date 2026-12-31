// Active menu: December 2026. Source and release notes: menus/2026/12-December/README.md.
// Prices are integer cents. Paid upgrades apply to each selected entree.
(() => {
  const choice = (id, label, extraCents = 0, fields = []) => ({ id, label, extraCents, fields });
  const select = (id, label, options) => ({ id, label, type: 'select', options });
  const checkbox = (id, label, extraCents = 0) => ({ id, label, type: 'checkbox', extraCents });
  const choices = labels => labels.map(label => choice(label.toLowerCase().replace(/[^a-z0-9]+/g, '-'), label));
  const dressing = labels => select('dressing', 'Dressing', choices(labels));
  const rice = () => select('rice', 'Rice', choices(['White rice', 'Brown rice']));
  const wings = (flavors, label = 'Flavored wings', id = 'flavored-wings') => choice(id, label, 0, [select('flavor', 'Wing flavor', choices(flavors))]);
  const catfish = () => choice('catfish', 'Blackened catfish fillet', 200);
  const salmon = () => choice('salmon', 'Salmon', 300);
  const plate = (meats, sides) => ({ id: 'mix-match', label: 'Mix & match entree', description: 'Choose one meat and two sides for this entree.', fields: [select('meat', 'Meat', meats), select('side-1', 'First side', sides), select('side-2', 'Second side', sides)] });
  const seasonedRice = () => choice('seasoned-rice', 'Seasoned rice', 0, [rice()]);
  window.PATRICE_MENUS = [
    { week: '2026-12-07', label: 'Week of December 7, 2026', priceCents: 6500, mealCount: 4, entrees: [
      { id: 'caesar', label: 'Caesar salad', description: 'Grilled chicken breast or salmon, croutons, and parmesan cheese.', fields: [select('protein', 'Protein', [choice('chicken', 'Grilled chicken breast'), salmon()]), dressing(['Caesar', 'Ranch', 'Italian', 'House vinaigrette'])] },
      { id: 'vodka-pasta', label: 'Pasta with vodka sauce and garlic bread', description: 'Choose grilled chicken or grilled shrimp.', fields: [select('protein', 'Protein', choices(['Grilled chicken', 'Grilled shrimp']))] },
      plate([choice('corned-beef', 'Corned beef', 300), salmon(), wings(['Buffalo', 'BBQ', 'Asian Garlic Parm', 'Hot Honey', 'Plain'])], choices(['Baked macaroni and cheese', 'Roasted red potatoes', 'Side salad', 'Cabbage', 'Corn on the cob']))
    ] },
    { week: '2026-12-14', label: 'Week of December 14, 2026', priceCents: 6500, mealCount: 4, entrees: [
      { id: 'kale', label: 'Kale salad', description: 'Red onion, colored peppers, cucumbers, fresh herbs, pecans, and dried cranberries. Feta cheese upon request.', fields: [dressing(['Cider dressing', 'Ranch', 'Italian', 'House vinaigrette', 'Caesar']), checkbox('feta', 'Add feta cheese')] },
      { id: 'stir-fry', label: 'Chicken or shrimp stir fry', description: 'Peppers, onions, carrots, snow peas, and broccoli in teriyaki sauce. Mushrooms upon request.', fields: [select('protein', 'Protein', choices(['Chicken', 'Shrimp'])), select('base', 'Rice or noodles', choices(['White rice', 'Brown rice', 'Garlic noodles'])), select('heat', 'Heat', choices(['Mild', 'Spicy'])), checkbox('mushrooms', 'Add mushrooms')] },
      plate([wings(['Plain', 'Jerk', 'Honey Garlic'], 'Baked whole wings', 'baked-wings'), choice('salmon-bites', 'Teriyaki salmon bites', 300), wings(['Buffalo', 'Asian Garlic Parm', 'Hot Honey', 'Plain']), catfish()], [choice('asian-noodles', 'Asian garlic noodles'), seasonedRice(), ...choices(['Side salad', 'Green beans'])])
    ] },
    { week: '2026-12-21', label: 'Week of December 21, 2026', priceCents: 6500, mealCount: 4, entrees: [
      { id: 'chili', label: 'Loaded chili', description: 'Turkey or beef chili. Toppings on the side: sour cream, salsa, green onions, cheddar cheese, and tortilla chips. Black beans upon request.', fields: [select('protein', 'Chili', choices(['Turkey', 'Beef'])), checkbox('black-beans', 'Add black beans')] },
      plate([wings(['Buffalo', 'BBQ', 'Asian', 'Garlic Parm', 'Hot Honey', 'Plain']), catfish(), wings(['Plain', 'Jerk', 'Honey Garlic'], 'Baked whole wings', 'baked-wings')], choices(['Baked sweet potatoes with honey butter', 'Baked white potatoes', 'Corn on the cob', 'Broccoli']))
    ] }
  ];
  window.PATRICE_A_LA_CARTE = {
    week: '2026-12-21', label: 'Week of December 21, 2026',
    items: [
      { id: 'cheddar-broccoli-soup', label: 'Cheddar broccoli soup', size: '16 oz', priceCents: 600 },
      { id: 'turkey-chili', label: 'Turkey chili (no toppings)', size: '16 oz', priceCents: 600 },
      { id: 'beef-chili', label: 'Beef chili (no toppings)', size: '16 oz', priceCents: 600 }
    ]
  };
})();
