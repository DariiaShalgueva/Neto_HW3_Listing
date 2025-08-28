import React, { type FC } from 'react';

interface ListingProps {
  items: ListingItem[];
}

const Listing: FC<ListingProps> = ({ items }) => {
  const formatPrice = (price: string, currencyCode: string): string => {
    const amount = parseFloat(price);
    
    if (currencyCode === 'USD') {
      return `$${amount.toFixed(2)}`;
    } else if (currencyCode === 'EUR') {
      return `€${amount.toFixed(2)}`;
    } else {
      return `${amount.toFixed(2)} ${currencyCode}`;
    }
  };

  const getQuantityLevel = (quantity: number): string => {
    if (quantity <= 10) {
      return 'level-low';
    } else if (quantity <= 20) {
      return 'level-medium';
    } else {
      return 'level-high';
    }
  };

  const truncateTitle = (title: string): string => {
    if (title.length > 50) {
      return title.substring(0, 50) + '…';
    }
    return title;
  };

  return (
    <div className="item-list">
      {items.map((item) => (
        <div key={item.listing_id} className="item">
          <div className="item-image">
            <a href={item.url}>
              <img 
                src={item.MainImage.url_570xN} 
                alt={truncateTitle(item.title)}
              />
            </a>
          </div>
          <div className="item-details">
            <p className="item-title">{truncateTitle(item.title)}</p>
            <p className="item-price">{formatPrice(item.price, item.currency_code)}</p>
            <p className={`item-quantity ${getQuantityLevel(item.quantity)}`}>
              {item.quantity} left
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Listing;