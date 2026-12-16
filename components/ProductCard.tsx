import Image from "next/image";
import Link from "next/link";
import type { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="card product-card h-100 shadow-sm">
      <div className="product-image-container">
        <Image
          src={product.image}
          alt={product.title}
          width={220}
          height={220}
          sizes="(max-width: 576px) 100vw, (max-width: 992px) 50vw, 220px"
          className="product-image"
        />
      </div>

      <div className="card-body d-flex flex-column">
        <h5 className="card-title product-title">{product.title}</h5>

        <p className="text-muted small text-capitalize">{product.category}</p>

        <h5 className="text-success fw-bold">${product.price.toFixed(2)}</h5>

        <p className="small">
          ⭐ {product.rating?.rate ?? 0} ({product.rating?.count ?? 0} reviews)
        </p>

        <Link href={`/products/${product.id}`} prefetch={true}>
          View Details
        </Link>
      </div>
    </div>
  );
}
