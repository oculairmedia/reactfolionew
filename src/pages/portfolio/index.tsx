import React, { useEffect, useState } from "react";
import { Seo } from "../../components/Seo";
import {
  meta,
  dataportfolio as fallbackPortfolio,
} from "../../content_option";
import { getPortfolioItems } from "../../utils/payloadApi";
import PortfolioItem from "../../components/PortfolioItem";
import type { PortfolioItem as PortfolioItemType } from "../../types";

export const Portfolio: React.FC = () => {
  const [dataportfolio, setDataPortfolio] =
    useState<PortfolioItemType[]>(fallbackPortfolio);

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchPortfolio = async () => {
      try {
        const portfolioData = await getPortfolioItems();
        setDataPortfolio(portfolioData);
      } catch { /* fallback data pre-populated */ }
    };

    fetchPortfolio();
  }, []);

  return (
    <>
      <div className="min-h-screen bg-base-100">
        <div className="page-shell page-portfolio">
          <Seo title="Portfolio" path="/portfolio" description="Selected product design, brand, motion and interactive work by Emmanuel Umukoro: Baken, Voices Unheard, Aquatic Resonance and more." />

          {dataportfolio.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <p className="text-base-content/60 font-mono text-sm uppercase tracking-wider">
                No portfolio items available
              </p>
            </div>
          ) : (
            <div className="animate-[fadeIn_0.3s_ease_forwards]">
              {/* Header */}
              <div className="page-heading">
                <h1>Work</h1>
                <p className="page-lede">
                  {dataportfolio.length} projects across product design, brand
                  identity, motion and interactive installations.
                </p>
              </div>

              {/* Portfolio Grid */}
              <div className="work-grid">
                {dataportfolio && dataportfolio.length > 0 ? (
                  dataportfolio.map((data, i) => (
                    <PortfolioItem key={data.id || i} data={data} index={i} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-16">
                    <p className="text-base-content/60 font-mono text-sm uppercase tracking-wider">
                      No portfolio items available
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
