import { useState } from 'react';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import './index.css';

function App() {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  return (
    <div className="app">
      {selectedProductId ? (
        <ProductDetails
          productId={selectedProductId}
          onBack={() => setSelectedProductId(null)}
        />
      ) : (
        <ProductList onSelectProduct={setSelectedProductId} />
      )}
    </div>
  );
}

export default App;