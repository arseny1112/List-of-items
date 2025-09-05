import '../App.css'

function ItemCard({ text, onDelete }: { text: string; onDelete: () => void }) {
  return (
    <div className='list-item'>
      {text}
      <button className='delete-button' onClick={onDelete}>
        Удалить
      </button>
    </div>
  );
}


export default ItemCard