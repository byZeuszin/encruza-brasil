const storeHeader = document.querySelector('body > header');
  const oversizedMenu = document.querySelector('#oversized-menu');
  function positionOversizedMenu() {
    oversizedMenu.style.setProperty('--oversized-menu-top', storeHeader.getBoundingClientRect().bottom + 'px');
  }
  oversizedMenu.addEventListener('beforetoggle', event => {
    if (event.newState === 'open') positionOversizedMenu();
  });
  window.addEventListener('scroll', () => {
    if (oversizedMenu.matches(':popover-open')) positionOversizedMenu();
  }, { passive:true });
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--store-header-height', storeHeader.offsetHeight + 'px');
    if (oversizedMenu.matches(':popover-open')) positionOversizedMenu();
  }).observe(storeHeader);

  const shippingMessage = document.querySelector('#shipping-message');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const shippingMessages = [
    shippingMessage.textContent,
    'Frete grátis a partir de 4 camisetas',
    'Pedidos pelo WhatsApp'
  ];
  let shippingIndex = 0;
  let shippingTimer;

  function setShippingRotation(playing) {
    clearInterval(shippingTimer);
    shippingTimer = playing ? setInterval(() => {
      shippingIndex = (shippingIndex + 1) % shippingMessages.length;
      const text = shippingMessages[shippingIndex];
      const message = shippingIndex === 1 ? document.createElement('strong') : document.createTextNode(text);
      if (shippingIndex === 1) message.textContent = text;
      shippingMessage.replaceChildren(message);
    }, 4000) : undefined;
  }

  reducedMotion.addEventListener('change', () => setShippingRotation(!reducedMotion.matches));
  setShippingRotation(!reducedMotion.matches);

let catalogUnavailable = false;
  let products = location.protocol !== 'file:' ? [] : [
    { name:'Calça Marinheiro Branco', type:'Calças', image:'Encruza - Calca Marinheiro Branco - Feed.png', description:'Calça branca com faixas laterais em azul e dourado. Ondas, cordas e âncoras estampam as duas pernas.' },
    { name:'Pombagira Cacurucaia Roxa', type:'Camisetas', image:'Encruza - Cacurucaia Roxa - Feed.png', description:'Camiseta com gola roxa, mangas florais e uma cena sob a lua cheia na estampa frontal.' },
    { name:'Pombagira Cigana', type:'Camisetas', image:'Encruza - Pombagira Cigana - Feed.png', description:'Camiseta com rosas nas mangas e estampa nas costas em tons de vinho, preto e dourado.' },
    { name:'Marinheiro Branco', type:'Camisetas', image:'Encruza - Marinheiro Branco - Campanha v2.png', description:'Camiseta com gola azul e estampa frontal de marinheiro, ondas e farol.' },
    { name:'Oxalá', type:'Camisetas', image:'Encruza - Oxala - Estudio - Campanha v2.png', description:'Camiseta de base branca com traços dourados e uma pomba na estampa frontal.' },
    { name:'Zé Pilintra', type:'Camisetas', image:'Encruza - Ze Pilintra - Costas - Campanha v2.png', description:'Camiseta preta com detalhes vermelhos e estampa nas costas.' }
  ];
  const search = document.querySelector('#search');
  let category = '';
  const subcategory = document.querySelector('#subcategory');
  const catalogContact = document.querySelector('#catalog-contact');
  const marinheiroSet = document.querySelector('#marinheiro-set');
  const collections = {
    'Orixás': [
      ['Iemanjá',/iemanja/], ['Omolu',/omolu|obaluae/], ['Oxalá',/oxala/], ['Oxum',/oxum/]
    ],
    Entidades: [
      ['Baianos',/baian/], ['Caboclos',/cabocl/], ['Exus',/exu|esu|marabo/],
      ['Malandros',/ze pilintra|maria navalha/], ['Marinheiros',/marinheir/],
      ['Pombagiras',/pombagira|maria padilha|maria quiteria/], ['Pretos-Velhos',/preto[ -]velho/]
    ],
    Ankara: [
      ['Tribais',/tribal/], ['Geométricas',/geometr|circulo|espiral/],
      ['Florais e folhagens',/floral|floresta/], ['Outras estampas',/roxo e preto|preto e dourado|multicolorido/]
    ]
  };
  const catalogIntros = {
    Conjuntos: 'Camisa e calça para vestir juntas.',
    Camisetas: 'Camisetas para o dia a dia e para a gira.',
    'Algodão': 'Camisetas de algodão com estampas inspiradas nos Orixás e nas Entidades.',
    Oversized: 'Camisetas de algodão com modelagem ampla.',
    'Calças': 'Calças para o terreiro e para o dia a dia.',
    'Orixás': 'Estampas inspiradas nos Orixás e nos símbolos que os representam.',
    Entidades: 'Estampas inspiradas nas Entidades e nos elementos que as identificam.',
    Ankara: 'Estampas de inspiração africana, com cores marcantes e motivos geométricos ou florais.'
  };
  const catalogIntro = document.querySelector('#catalog-intro');
  const categoryPhoto = document.querySelector('#category-feature-photo');
  const categoryPhotos = new Map(
    [...document.querySelectorAll('.category-tile[data-category]')].map(tile => [
      tile.dataset.category, tile.querySelector('img').getAttribute('src')
    ])
  );
  categoryPhotos.set('Camisetas','Encruza - Cacurucaia Roxa - Feed.png');
  const oversizedPhoto = 'Encruza - Oversized Preta - Costas - Modelo Feminina.png';
  categoryPhotos.set('Algodão',oversizedPhoto);
  categoryPhotos.set('Oversized',oversizedPhoto);
  const catalogTitle = document.querySelector('#catalog-title');
  const defaultCatalogTitle = catalogTitle.textContent;
  const defaultCatalogIntro = catalogIntro.textContent;
  const personalizationLinks = document.querySelectorAll('a[href="#terreiros"]');
  function selectCategory(next) {
    category = next;
    document.body.classList.toggle('category-page',Boolean(next));
    personalizationLinks.forEach(link => {
      link.setAttribute('href',next ? './#terreiros' : '#terreiros');
    });
    catalogTitle.textContent = next === 'Camisetas' ? 'Camisas' : next || defaultCatalogTitle;
    catalogIntro.textContent = catalogIntros[next] || defaultCatalogIntro;
    const photo = categoryPhotos.get(next);
    categoryPhoto.hidden = !photo;
    if (photo) categoryPhoto.src = photo;
    else categoryPhoto.removeAttribute('src');
    const groups = Object.hasOwn(collections,next) ? collections[next] : [];
    subcategory.closest('label').hidden = !groups.length;
    subcategory.replaceChildren(new Option('Todas',''), ...groups.map(([name]) => new Option(name,name)));
  }
  const grid = document.querySelector('#products');
  const productSort = document.querySelector('#product-sort');
  const compareProducts = {
    name: (a,b) => a.name.localeCompare(b.name,'pt-BR'),
    'price-low': (a,b) => a.price - b.price,
    'price-high': (a,b) => b.price - a.price
  };
  const results = document.querySelector('#results');
  const dialog = document.querySelector('#product');
  const bagDialog = document.querySelector('#bag');
  const bagItems = document.querySelector('#bag-items');
  const sizeGuide = dialog.querySelector('.size-guide');
  const sizeTable = document.querySelector('#size-table');
  const measurements = {
    Camisetas: {
      Masculina: [
        ['PP',49,66,60], ['P',50,68,61], ['M',52,70,63], ['G',55,76,66],
        ['GG',57,79,72], ['EXG',60,80,73], ['EXGG',62,84,75]
      ],
      Feminina: [
        ['P',45,57,57], ['M',47,59,58], ['G',49,61,60], ['GG',53,63,61], ['EXG',55,65,62]
      ],
      Infantil: [
        ['2',35,47,42], ['4',38,50,45], ['6',40,53,48], ['8',42,57,51],
        ['10',44,60,54], ['12',46,64,57], ['14',48,66,60]
      ]
    },
    Calças: {
      Unissex: [['PP',105],['P',108],['M',111],['G',113],['GG',115],['XG',117],['G1',119],['G2',121]],
      Infantil: [['4',69],['6',74],['8',79],['10',85],['12',90],['14',96]]
    }
  };
  const measurementNotes = {
    Masculina:'A ficha usa EXG e EXGG. Confirme a equivalência com os tamanhos XG e EXG da loja.',
    Feminina:'A ficha usa EXG. Confirme a equivalência com o tamanho XG da loja.'
  };
  const productFit = document.querySelector('#product-fit');
  const sizeOptions = dialog.querySelector('.size-options');
  const sizeCharts = {
    Camisetas: {
      Masculina: ['PP','P','M','G','GG','XG','EXG'],
      Feminina: ['P','M','G','GG','XG'],
      Infantil: ['2','4','6','8','10','12','14']
    },
    Calças: {
      Unissex: ['PP','P','M','G','GG','XG','G1','G2'],
      Infantil: ['4','6','8','10','12','14']
    }
  };
  const shipping = document.querySelector('#shipping');
  const shippingResult = document.querySelector('#shipping-result');
  const payment = document.querySelector('#payment');
  const paymentResult = document.querySelector('#payment-result');
  const previewNote = paymentResult.textContent;
  const bag = [];
  const flatShippingCents = 1000;
  const freeShippingThreshold = 4;
  const shirtCount = () => bag.reduce((sum,item) => sum + (item.product.type === 'Camisetas' ? item.quantity : 0),0);
  const shippingReward = document.querySelector('#shipping-reward');
  const rewardMessage = document.querySelector('#shipping-reward-message');
  const rewardProgress = document.querySelector('#shipping-progress');
  rewardProgress.max = freeShippingThreshold;
  const bagTotal = document.querySelector('#bag-total');
  const subtotalCents = () => bag.reduce((sum,item) => sum + item.product.price * item.quantity,0);
  const money = new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL'});
  const previewPrices = [[15191,15990],[10441,10990],[10441,10990],[10990],[10990],[10990]];
  products.forEach((product,index) => {
    [product.price,product.originalPrice] = previewPrices[index];
  });
  const bagNotice = document.querySelector('#bag-notice');
  const bagLine = document.querySelector('#bag-line');
  const formatPrice = cents => money.format(cents / 100);
  function showPrice(element, product) {
    element.textContent = formatPrice(product.price);
    if (product.originalPrice) {
      const original = document.createElement('del');
      original.textContent = formatPrice(product.originalPrice);
      element.append(original);
    }
  }
  let selectedProduct;

  function normalize(value) {
    return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
  }

  function whatsapp(message) {
    return 'https://wa.me/5534992005211?text=' + encodeURIComponent(message);
  }

  function renderSizes() {
    const sizes = sizeCharts[selectedProduct.type][productFit.value];
    const defaultSize = sizes.includes('M') ? 'M' : sizes[0];
    sizeOptions.replaceChildren(...sizes.map(size => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'product-size';
      radio.value = size;
      radio.checked = size === defaultSize;
      const text = document.createElement('span');
      text.textContent = size;
      label.append(radio,text);
      return label;
    }));
    renderSizeGuide();
  }

  function renderSizeGuide() {
    const type = selectedProduct.type;
    const fit = productFit.value;
    const isShirt = type === 'Camisetas';
    const caption = document.createElement('caption');
    const model = fit === 'Feminina' ? 'Baby look' : fit;
    caption.textContent = isShirt ? 'Camisa manga longa · ' + model + ' (cm)' : 'Calça com elástico · ' + model + ' (cm)';
    sizeTable.replaceChildren(caption);
    const headers = isShirt ? ['Tamanho','Largura','Altura','Manga'] : ['Tamanho','Comprimento total'];
    const headings = sizeTable.createTHead().insertRow();
    for (const title of headers) {
      const cell = document.createElement('th');
      cell.scope = 'col';
      cell.textContent = title;
      headings.append(cell);
    }
    const body = sizeTable.createTBody();
    for (const [size,...values] of measurements[type][fit]) {
      const row = body.insertRow();
      const label = document.createElement('th');
      label.scope = 'row';
      label.textContent = size;
      row.append(label);
      for (const value of values) row.insertCell().textContent = value;
    }
    document.querySelector('#size-guide-copy').textContent = isShirt
      ? 'Compare com uma peça estendida. Estas medidas são da ficha de manga longa. Para manga curta, confirme as medidas com a Encruza.'
      : 'Compare o comprimento com uma calça estendida, do cós até a barra.';
    const notes = [];
    if (isShirt && fit !== 'Infantil') notes.push('As medidas podem variar até 2 cm.');
    if (isShirt && measurementNotes[fit]) notes.push(measurementNotes[fit]);
    const note = document.querySelector('#size-guide-note');
    note.textContent = notes.join(' ');
    note.hidden = !notes.length;
  }
  productFit.addEventListener('change',renderSizes);

  function openProduct(product) {
    selectedProduct = product;
    productFit.replaceChildren(...Object.keys(sizeCharts[product.type]).map(fit => new Option(fit,fit)));
    renderSizes();
    sizeGuide.open = false;
    const photo = document.querySelector('#product-image');
    photo.src = product.image;
    photo.alt = product.name + ' no corpo';
    document.querySelector('#product-name').textContent = productTitle(product);
    showPrice(document.querySelector('#product-price'), product);
    document.querySelector('#product-description').textContent = product.description;
    dialog.showModal();
  }

  function resetQuote() {
    shippingResult.textContent = '';
    bagTotal.hidden = true;
    payment.disabled = true;
    paymentResult.textContent = previewNote;
  }

  function renderBag() {
    const count = bag.reduce((sum,item) => sum + item.quantity,0);
    const remaining = Math.max(0,freeShippingThreshold - shirtCount());
    shippingReward.hidden = count === 0;
    rewardProgress.value = freeShippingThreshold - remaining;
    rewardMessage.textContent = remaining === 0 ? 'Você ganhou frete grátis!'
      : remaining === 1 ? 'Falta 1 camiseta para o frete grátis.'
      : 'Faltam ' + remaining + ' camisetas para o frete grátis.';
    document.querySelector('#bag-count').textContent = count;
    document.querySelector('#bag-title').textContent = 'Sua sacola (' + count + ')';
    document.querySelector('#bag-subtotal').textContent = formatPrice(subtotalCents());
    bagItems.replaceChildren(...bag.map((item,index) => {
      const {product,fit,size,quantity} = item;
      const row = bagLine.content.firstElementChild.cloneNode(true);
      row.querySelector('img').src = product.image;
      row.querySelector('strong').textContent = productTitle(product);
      row.querySelector('.item-size').textContent = fit + ' · Tamanho ' + size;
      row.querySelector('output').textContent = quantity;
      row.querySelector('.item-price').textContent = formatPrice(product.price * quantity);
      const [minus,plus,remove] = row.querySelectorAll('button');
      function changeQuantity(next, focusIndex) {
        if (next === 0) bag.splice(index,1);
        else item.quantity = next;
        bagNotice.textContent = '';
        resetQuote();
        renderBag();
        const updatedRow = bagItems.children[Math.min(index,bag.length - 1)];
        (updatedRow?.querySelectorAll('button')[focusIndex] ?? bagDialog.querySelector('.close')).focus();
      }
      minus.addEventListener('click', () => changeQuantity(quantity - 1,0));
      plus.addEventListener('click', () => changeQuantity(quantity + 1,1));
      remove.addEventListener('click', () => changeQuantity(0,2));
      return row;
    }));
    if (!bag.length) bagItems.textContent = 'Sua sacola está vazia.';
    shipping.hidden = bag.length === 0;
    payment.hidden = bag.length === 0;
  }

  function productTitle(product) {
    return product.type === 'Camisetas' && !/^camis(?:eta|a)\b/i.test(product.name)
      ? 'Camiseta ' + product.name
      : product.name;
  }

  function renderProducts() {
    const term = normalize(search.value);
    const group = Object.hasOwn(collections,category) ? collections[category] : null;
    const selectedGroup = group?.find(([name]) => name === subcategory.value);
    const visible = products.filter(product => {
      const name = normalize(product.name);
      if (!normalize(productTitle(product)).includes(term)) return false;
      if (category === 'Algodão') return product.type === 'Algodão' || product.type === 'Oversized';
      if (!group) return !category || product.type === category;
      if (product.type !== 'Camisetas') return false;
      if (category === 'Ankara') return name.includes('ankara') && (!selectedGroup || selectedGroup[1].test(name));
      return selectedGroup ? selectedGroup[1].test(name) : group.some(([,pattern]) => pattern.test(name));
    });
    const compare = compareProducts[productSort.value];
    if (compare) visible.sort(compare);
    const showSet = category === 'Conjuntos' && 'conjunto marinheiro branco camisa calca'.includes(term)
      && ['Marinheiro Branco','Calça Marinheiro Branco'].every(name => products.some(product => product.name === name));
    marinheiroSet.hidden = !showSet;
    results.textContent = catalogUnavailable ? 'O catálogo está indisponível no momento. Consulte a loja pelo WhatsApp.' : showSet ? '1 conjunto' : visible.length
      ? visible.length + (visible.length === 1 ? ' peça' : ' peças')
      : 'Nenhuma peça cadastrada para esta seleção.';
    catalogContact.hidden = !catalogUnavailable && (showSet || visible.length > 0 || !category);
    if (!catalogContact.hidden) {
      const selection = subcategory.value || category;
      catalogContact.href = whatsapp('Olá! Gostaria de consultar o catálogo da Encruza.' + (selection ? ' Categoria: ' + selection + '.' : ''));
    }
    grid.replaceChildren(...visible.map(product => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'card';
      const photo = document.createElement('img');
      photo.src = product.image;
      photo.alt = '';
      photo.loading = 'lazy';
      photo.className = 'product-photo';
      if (product.name === 'Zé Pilintra') photo.classList.add('product-photo--wide');
      const title = document.createElement('strong');
      title.textContent = productTitle(product);
      const buy = document.createElement('span');
      buy.className = 'card-buy';
      buy.textContent = 'Escolher tamanho';
      card.setAttribute('aria-label', 'Escolher tamanho de ' + productTitle(product));
      const media = document.createElement('span');
      media.className = 'card-media';
      const closePhoto = photo.cloneNode();
      closePhoto.className = 'product-close';
      media.append(photo,closePhoto,buy);
      const price = document.createElement('span');
      price.className = 'price';
      showPrice(price, product);
      const mobileBuy = buy.cloneNode(true);
      mobileBuy.classList.add('mobile-buy');
      card.append(media,title,price,mobileBuy);
      card.addEventListener('click', () => openProduct(product));
      return card;
    }));
    document.querySelector('.reset-category').hidden = !category;
    document.querySelectorAll('.category-tile[data-category]').forEach(link => {
      link.setAttribute('aria-current', String(link.dataset.category === category));
    });
  }

  productSort.addEventListener('change',renderProducts);
  subcategory.addEventListener('change', () => {
    const url = new URL(location.href);
    if (subcategory.value) url.searchParams.set('subcategoria',subcategory.value);
    else url.searchParams.delete('subcategoria');
    history.replaceState(null,'',url);
    renderProducts();
  });

  document.querySelector('#quote').href = whatsapp('Olá! Quero um orçamento de camisetas personalizadas para meu terreiro.\nNome da casa: \nQuantidade aproximada: \nIdeia da estampa: ');
  document.querySelector('#open-bag').addEventListener('click', () => {
    bagNotice.textContent = '';
    bagDialog.showModal();
  });
  document.querySelector('#add-bag').addEventListener('click', () => {
    const size = dialog.querySelector('[name="product-size"]:checked').value;
    const fit = productFit.value;
    const existing = bag.find(item => item.product === selectedProduct && item.fit === fit && item.size === size);
    if (existing) existing.quantity += 1;
    else bag.push({product:selectedProduct,fit,size,quantity:1});
    bagNotice.textContent = 'Peça adicionada à sacola.';
    resetQuote();
    renderBag();
    dialog.close();
    bagDialog.showModal();
  });
  const postalCode = document.querySelector('#postal-code');
  const estimatedShipping = () => shirtCount() >= freeShippingThreshold ? 0 : flatShippingCents;
  postalCode.addEventListener('input',resetQuote);
  shipping.addEventListener('submit', event => {
    event.preventDefault();
    const shippingCents = estimatedShipping();
    shippingResult.textContent = shippingCents === 0 ? 'Estimativa de frete grátis'
      : 'Frete estimado · ' + formatPrice(shippingCents);
    bagTotal.querySelector('output').textContent = formatPrice(subtotalCents() + shippingCents);
    bagTotal.hidden = false;
    payment.disabled = false;
    paymentResult.textContent = 'O WhatsApp abre com os itens e o CEP. Confirme os valores, o prazo e o pagamento com a loja.';
  });
  payment.addEventListener('click', () => {
    if (!bag.length || !shipping.reportValidity()) return;
    const lines = bag.map(({product,fit,size,quantity}) => quantity + ' × ' + productTitle(product) + ' · ' + fit + ' · ' + size);
    const message = [
      'Olá! Gostaria de confirmar este pedido da Encruza Brasil:',
      ...lines,
      'CEP: ' + postalCode.value,
      'Total estimado: ' + formatPrice(subtotalCents() + estimatedShipping())
    ].join('\n');
    location.assign(whatsapp(message));
  });
  search.addEventListener('input',renderProducts);
  document.querySelector('#store-search').addEventListener('submit', event => {
    event.preventDefault();
    renderProducts();
    document.querySelector('#catalogo').scrollIntoView();
  });
  const categoryLinks = [...document.querySelectorAll('[data-category]')];
  const validCategories = new Set(categoryLinks.map(link => link.dataset.category));
  function readCatalogLocation() {
    const params = new URLSearchParams(location.search);
    const requested = params.get('categoria');
    selectCategory(validCategories.has(requested) ? requested : '');
    const requestedSubcategory = params.get('subcategoria');
    if ([...subcategory.options].some(option => option.value === requestedSubcategory)) {
      subcategory.value = requestedSubcategory;
    }
  }
  categoryLinks.forEach(link => {
    const url = new URL('#catalogo',location.href);
    url.searchParams.delete('subcategoria');
    if (link.dataset.category) url.searchParams.set('categoria',link.dataset.category);
    else url.searchParams.delete('categoria');
    link.href = url.href;
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.closest('#oversized-menu')) oversizedMenu.hidePopover();
      if (location.href !== link.href) history.pushState(null,'',link.href);
      search.value = '';
      readCatalogLocation();
      renderProducts();
      if (category) window.scrollTo(0,0);
      else document.querySelector('#catalogo').scrollIntoView();
    });
  });
  window.addEventListener('popstate', () => {
    search.value = '';
    readCatalogLocation();
    renderProducts();
  });
  async function loadCatalog() {
    const endpoint = new URL('/rest/v1/catalog_products', catalogConfig.url);
    endpoint.search = new URLSearchParams({
      select: 'name,type,image,description,price,original_price',
      order: 'id.asc'
    });
    const response = await fetch(endpoint, {
      headers: { apikey: catalogConfig.key },
      signal: AbortSignal.timeout(4000)
    });
    if (!response.ok) throw new Error('Catálogo indisponível');
    products = (await response.json()).map(({original_price, ...product}) => ({
      ...product,
      originalPrice: original_price
    }));
  }

  renderBag();
  readCatalogLocation();
  loadCatalog().catch(() => {
    catalogUnavailable = location.protocol !== 'file:';
  }).finally(renderProducts);