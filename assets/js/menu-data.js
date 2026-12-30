// Active menu: January 2027. Source and release notes: menus/2027/01-January/README.md.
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
  const regularDressings = ['Caesar', 'Ranch', 'Italian', 'House vinaigrette'];
  const flavoredWings = () => wings(['Buffalo', 'BBQ', 'Asian', 'Garlic Parm', 'Hot Honey', 'Plain']);
  const chicken = flavors => choice('grilled-chicken-breast', 'Grilled chicken breast', 0, [select('flavor', 'Chicken flavor', choices(flavors))]);
  const cheese = () => select('cheese', 'Cheese', choices(['Creamy cheese', 'Shredded cheese']));
  window.PATRICE_MENUS = [
    { week: '2027-01-04', label: 'Week of January 4, 2027', priceCents: 6500, mealCount: 4, entrees: [
      { id: 'grilled-chicken-salad', label: 'Grilled chicken salad', description: 'Grilled chicken breast, tomato, cucumber, shredded cheese, and green onions.', fields: [dressing(regularDressings)] },
      { id: 'chicken-chipotle-bowl', label: 'Chicken chipotle bowl', description: 'Cilantro lime rice and grilled fajita vegetables. Black beans upon request. Optional toppings are served on the side.', fields: [
        checkbox('black-beans', 'Add black beans'), checkbox('sour-cream', 'Sour cream on the side'), checkbox('salsa', 'Salsa on the side'), checkbox('corn-salsa', 'Corn salsa on the side'), checkbox('pico-de-gallo', 'Pico de gallo on the side'), checkbox('tortilla-chips', 'Tortilla chips on the side'), checkbox('guacamole', 'Homemade guacamole on the side', 200)
      ] },
      plate([flavoredWings(), catfish(), salmon()], choices(['Veggie fried rice', 'Mixed vegetable medley', 'Broccoli', 'Baked sweet potatoes with honey butter', 'Side salad']))
    ] },
    { week: '2027-01-11', label: 'Week of January 11, 2027', priceCents: 6500, mealCount: 4, entrees: [
      { id: 'kale', label: 'Kale salad', description: 'Red onion, colored peppers, cucumbers, fresh herbs, pecans, dried cranberries, and Granny Smith apples. Feta cheese upon request.', fields: [dressing(['Cider dressing', 'Ranch', 'Italian', 'House vinaigrette']), checkbox('feta', 'Add feta cheese')] },
      { id: 'marry-me-chicken', label: 'Marry me chicken', description: 'Chicken, sundried tomatoes, and spinach in a cream sauce, served with mashed potatoes.', fields: [] },
      plate([wings(['Plain', 'Honey Garlic'], 'Baked whole wings', 'baked-wings'), salmon(), wings(['Buffalo', 'Asian Garlic Parm', 'Hot Honey', 'Plain']), catfish()], [choice('mashed-potatoes', 'Mashed potatoes'), seasonedRice(), ...choices(['Side salad', 'Green beans', 'Corn on the cob'])])
    ] },
    { week: '2027-01-18', label: 'Week of January 18, 2027', priceCents: 6500, mealCount: 4, entrees: [
      { id: 'caesar', label: 'Caesar salad', description: 'Grilled chicken breast or salmon, croutons, and parmesan cheese.', fields: [select('protein', 'Protein', [choice('chicken', 'Grilled chicken breast'), salmon()]), dressing(regularDressings)] },
      { id: 'rasta-pasta', label: 'Rasta pasta and garlic bread', description: 'Choose jerk chicken or jerk shrimp.', fields: [select('protein', 'Protein', choices(['Jerk chicken', 'Jerk shrimp']))] },
      plate([flavoredWings(), catfish(), chicken(['Plain', 'Teriyaki', 'Garlic butter'])], choices(['Asian garlic noodles', 'Broccoli', 'Corn on the cob', 'Baked sweet potato with honey butter', 'Baked potato with butter and sour cream', 'Side salad']))
    ] },
    { week: '2027-01-25', label: 'Week of January 25, 2027', priceCents: 6500, mealCount: 4, entrees: [
      { id: 'chef-salad', label: 'Chef salad', description: 'Turkey, cucumbers, tomato, green onions, shredded cheese, boiled egg, and croutons. Ham and bacon upon request.', fields: [dressing(['Ranch', 'Italian', 'House vinaigrette']), checkbox('ham', 'Add ham'), checkbox('bacon', 'Add bacon')] },
      { id: 'stuffed-loaded-potato', label: 'Stuffed loaded potato', description: 'Includes garlic butter. Chicken bacon ranch: grilled chicken, bacon, cheese, ranch and sour cream on the side. Alfredo: grilled chicken or shrimp, Alfredo sauce and shredded parmesan. Veggie and cheese: broccoli, mushrooms, sautéed onions and spinach, cheese, and sour cream on the side; optional chicken.', fields: [
        select('filling', 'Potato filling', [
          choice('chicken-bacon-ranch', 'Chicken, bacon, ranch', 0, [cheese()]),
          choice('alfredo', 'Alfredo with chicken or shrimp', 0, [select('protein', 'Protein', choices(['Grilled chicken', 'Grilled shrimp']))]),
          choice('veggie-cheese', 'Veggie and cheese', 0, [cheese(), checkbox('add-chicken', 'Add chicken', 200)])
        ])
      ] },
      plate([flavoredWings(), catfish(), chicken(['Plain', 'Garlic butter'])], choices(['Asian garlic noodles', 'Veggie fried rice', 'Green beans', 'Corn on the cob', 'Baked potato with butter and sour cream', 'Side salad']))
    ] }
  ];
  window.PATRICE_A_LA_CARTE = null;
})();
