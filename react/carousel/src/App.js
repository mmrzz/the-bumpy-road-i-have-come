import browniesImage from "./images/brownies.jpg"
import lolipopsImage from "./images/lolipops.jpg"
import blueberryPieImage from "./images/blueberry-pie.jpg"
import breadImage from "./images/bread.jpg"
import chocolateCakeImage from "./images/chocolate-cake.jpg"
import coffeeImage from "./images/coffee.jpg"
import crossientImage from "./images/crossient.jpg"
import iceCreamImage from "./images/ice-cream.jpg"
import pastriesImage from "./images/pastries.jpg"
import strawberryShakeImage from "./images/strawberry-shake.jpg"
import teaImage from "./images/tea.jpg"
import cookieimage from "./images/cookie.jpg"

import { useState, useRef, useEffect } from "react"

function App() {

  const menuItems = [
    {name: 'Brownies',
      image: [browniesImage],
      price: 2.50
    },
    {name: 'Lolipop',
      image: [lolipopsImage],
      price: 1.50
    },
    {name: 'Blueberry Pie',
      image: [blueberryPieImage],
      price: 7.75
    },
    {name: 'Bread',
      image: [breadImage],
      price: 1.00
    },
    {name: 'Chocolate Cake',
      image: [chocolateCakeImage],
      price: 9.75
    },
    {name: 'Crossient',
      image: [crossientImage],
      price: 5.00
    },
    {name: 'Coffee',
      image: [coffeeImage],
      price: 4.99
    },
    {name: 'Ice Cream',
      image: [iceCreamImage],
      price: 5.50
    },
    {name: 'Pastery',
      image: [pastriesImage],
      price: 2.50
    },
    {name: 'Strawberry Shake',
      image: [strawberryShakeImage],
      price: 12.75
    },
    {name: 'Tea',
      image: [teaImage],
      price: 3.25
    },
    {name: 'Cookie',
      image: [cookieimage],
      price: 3.50
    },
  ];

  const extendedMenu =[menuItems[menuItems.length-3], menuItems[menuItems.length-2], menuItems[menuItems.length-1], ...menuItems, menuItems[0], menuItems[1], menuItems[2]];

  const scrollRef = useRef();
  const [index, setIndex] = useState(0);
  const [ isScrolling, setIsscrolling ] = useState(false)


  useEffect(() => {
    setIndex(3)
    setTimeout(() => {
      document.querySelector('.active').scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
    }, 10);
  }, [])

  const jumpToIndex = (index) => {
    if (!scrollRef.current) return;

    setIsscrolling(true)

    const container = scrollRef.current;
    const item = container.children[index];
    setTimeout( () => {
      item.scrollIntoView({ behavior: "auto", inline: "center" });
      console.log('I jumped it', index);
      setIsscrolling(false)
    }, 1000)

  };

  const scrollToIndex = (newIndex) => {
    if (!scrollRef.current) return;

    setIsscrolling(true)

    const container = scrollRef.current;
    const item = container.children[newIndex];
    item.scrollIntoView({ behavior: 'smooth', inline: 'center' });
    console.log('I scrolled it', newIndex)
    setTimeout( () => setIsscrolling(false), 1000)
  };

  const handleNav = (dir) => {
    let newIndex = dir === 'left'
      ? (index - 1 + extendedMenu.length) % extendedMenu.length
      : (index + 1) % extendedMenu.length;
    if (newIndex !== null && newIndex !== index) {
      if (newIndex === extendedMenu.length -3 ) {
        scrollToIndex(newIndex);
        jumpToIndex(3);
      } else if (newIndex === 2 ) {
        scrollToIndex(newIndex);
        jumpToIndex(extendedMenu.length - 4);
      } else {
        setIndex(newIndex)
        if (!isScrolling) scrollToIndex(newIndex)
      }
    }
  };

  useEffect(() => {
    const container = scrollRef.current;

    const onScroll = () => {

      const container = scrollRef.current;
      const containerRect = container.getBoundingClientRect();
      const centerX = containerRect.left + containerRect.width / 2;

      const minX = centerX - 10;
      const maxX = centerX + 10;
      
      const items = document.querySelectorAll('.carousel-item');
      let closestIndex = null;

      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;

        const distance = Math.abs(itemCenter - centerX);
        const maxDistance = containerRect.width / 2;

        const normalized = Math.min(distance / maxDistance, 1);

        const scale = 1 - 0.3 * Math.pow(normalized, 1/1);        // center = 1, side = 0.8
        const translateY = -100 * Math.pow(normalized, 1/2);        // center = 0px, side = 20px up
        const opacity = 1 - 0.8 * Math.pow(normalized, 1/10);      // center = 1, side = 0.5

      item.style.transform = `translateY(${translateY}px) scale(${scale})`;
      item.style.opacity = opacity;

        if (itemCenter >= minX && itemCenter <= maxX) {
          closestIndex = index;
        }
      });

      if (closestIndex !== null && closestIndex !== index) {
        if (closestIndex === extendedMenu.length - 3 ) {
          setIndex(3);
          jumpToIndex(3);
        } else if (closestIndex === 2 ) {
          setIndex(extendedMenu.length - 4);
          jumpToIndex(extendedMenu.length - 4);
        } else {
          setIndex(closestIndex);
          if (!isScrolling) scrollToIndex(closestIndex);    
        }
      }      
    };

    container.addEventListener('scroll', onScroll);
    return () => container.removeEventListener('scroll', onScroll);

  }, [index, extendedMenu.length]);

  return (
    <div className="app">
      <h1>Top of the morning</h1>
      <div className="menu">
        <div className="cafe-carousel-container">
          <button className="nav-button left" onClick={() => handleNav('left')}>‹</button>

          <div className="carousel-scroll" ref={scrollRef}>

            {extendedMenu.map((item, i) => (
                <img key={i} className={(i === index ? 'active' : '') + " carousel-item"} src={item.image} alt={item.name} />
            ))}

          </div>

          <button className="nav-button right" onClick={() => handleNav('right')}>›</button>
        </div>

        <div className="into">
          <h2>{extendedMenu[index].name}</h2>
          <p>${extendedMenu[index].price.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
