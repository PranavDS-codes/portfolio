/* eslint-disable @next/next/no-img-element -- small static logos, no optimisation needed */
import { products } from "@/data/profile";
import { externalLinkProps } from "@/lib/utils";

export function Products() {
  return (
    <div className="glass mb-4 p-5">
      <p className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-amber">My products</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {products.map((product) => (
          <li key={product.href} className="flex-auto">
            <a
              href={product.href}
              className="flex items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border border-line bg-white/[0.06] py-1.5 pl-1.5 pr-3 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.14] hover:text-white"
              {...externalLinkProps(product.href)}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
                <img src={product.logo} alt="" className="h-full w-full object-contain" />
              </span>
              {product.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
