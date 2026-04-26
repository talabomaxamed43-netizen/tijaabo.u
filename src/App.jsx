import React, { useState, useEffect } from 'react';

function ProductApp() {

  const [products, setProducts] = useState([]);

  
  const [input, setInput] = useState({ id: '', name: '', qime: '' });

  useEffect(() => {
    console.log("Liiska alaabta hadda waa:", products);
  }, [products]);

 
  const handleAdd = () => {
    if (input.id && input.name && input.qime) {
      setProducts([...products, input]);
      setInput({ id: '', name: '', qime: '' }); 
    } else {
      alert("Fadlan buuxi dhammaan meelaha bannaan!");
    }
  };

  const handleDelete = (id) => {
    
    const updatedProducts = products.filter((item) => item.id !== id);
    setProducts(updatedProducts);
  };

  
  const handleIncrement = (id) => {
    const updatedProducts = products.map((item) => {
      if (item.id === id) {
        return { ...item, qime: parseInt(item.qime) + 10 };
      }
      return item;
    });
    setProducts(updatedProducts);
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Maareeyaha Alaabta (React Hooks)</h2>

      {/* Qaybta Inputs-ka */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          placeholder="Geli ID" 
          value={input.id} 
          onChange={(e) => setInput({...input, id: e.target.value})} 
        />
        <input 
          placeholder="Magaca Alaabta" 
          value={input.name} 
          onChange={(e) => setInput({...input, name: e.target.value})} 
        />
        <input 
          type="number" 
          placeholder="Qiimaha" 
          value={input.qime} 
          onChange={(e) => setInput({...input, qime: e.target.value})} 
        />
        <button onClick={handleAdd} style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '5px 15px', cursor: 'pointer' }}>
          Add Product
        </button>
      </div>

      {/* Muujinta Liiska */}
      <table border="1" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={{ padding: '10px' }}>ID</th>
            <th style={{ padding: '10px' }}>Magaca</th>
            <th style={{ padding: '10px' }}>Qiimaha ($)</th>
            <th style={{ padding: '10px' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td style={{ padding: '10px' }}>{p.id}</td>
              <td style={{ padding: '10px' }}>{p.name}</td>
              <td style={{ padding: '10px' }}>{p.qime}</td>
              <td style={{ padding: '10px' }}>
                <button onClick={() => handleIncrement(p.id)} style={{ marginRight: '10px' }}>
                  + Korin
                </button>
                <button 
                  onClick={() => handleDelete(p.id)} 
                  style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {products.length === 0 && <p style={{ textAlign: 'center', marginTop: '20px' }}>Ma jirto alaab ku jirta liiska.</p>}
    </div>
  );
}

export default ProductApp;