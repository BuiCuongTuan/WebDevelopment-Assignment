import { Star } from "lucide-react";

const ProductCard = ({ book }) => {
  return (
    <div className="bg-white rounded-xl p-4 hover:shadow-lg transition-shadow duration-300 border border-slate-100 group relative flex flex-col h-full cursor-pointer">
      {/* Discount Badge */}
      {book.discount > 0 && (
        <div className="absolute top-2 right-2 z-10 bg-fahasa text-white text-[11px] font-bold px-2 py-1 rounded-md shadow-sm">
          -{book.discount}%
        </div>
      )}

      {/* Image */}
      <div className="relative aspect-[3/4] mb-4 overflow-hidden rounded-md bg-slate-50 flex items-center justify-center">
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1">
        <h3 className="font-medium text-slate-800 text-sm line-clamp-2 mb-1 group-hover:text-fahasa transition-colors leading-tight">
          {book.title}
        </h3>

        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-fahasa font-bold text-lg">
              {book.price.toLocaleString("vi-VN")} đ
            </span>
          </div>
          {book.originalPrice > book.price && (
            <div className="text-slate-400 text-xs line-through mb-2">
              {book.originalPrice.toLocaleString("vi-VN")} đ
            </div>
          )}

          <div className="flex items-center gap-1 mt-1">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  fill={i < Math.floor(book.rating) ? "currentColor" : "none"}
                />
              ))}
            </div>
            <span className="text-slate-400 text-[10px]">({book.reviews})</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
