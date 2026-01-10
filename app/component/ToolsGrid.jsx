'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { COLORS, PDF_TOOLS, TOOL_CATEGORIES } from '../constant';
import ToolCard from './ToolCard';
import CategoryFilter from './CategoryFilter';

export default function ToolsGrid() {
  const [activeCategory, setActiveCategory] = useState(TOOL_CATEGORIES.ALL);
  const router = useRouter();

  const filteredTools = activeCategory === TOOL_CATEGORIES.ALL 
    ? PDF_TOOLS 
    : PDF_TOOLS.filter(tool => tool.category === activeCategory);

  const handleToolClick = (tool) => {
    // Navigate to the tool page using Next.js router
    router.push(`/features/${tool.id}`);
  };

  return (
    <section 
      id="tools-section"
      style={{
        padding: '80px 0 100px',
        backgroundColor: COLORS.white,
        position: 'relative'
      }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '-10%',
        width: '300px',
        height: '300px',
        background: `radial-gradient(circle, ${COLORS.accentLight} 0%, transparent 70%)`,
        opacity: 0.4,
        zIndex: 0
      }} />
      
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 16px',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: 'clamp(32px, 8vw, 64px)'
        }}>
          <h2 style={{
            fontSize: 'clamp(28px, 6vw, 48px)',
            fontWeight: '800',
            color: COLORS.textPrimary,
            marginBottom: '16px',
            letterSpacing: '-1px'
          }}>
            All the PDF tools you need
          </h2>
          <p style={{
            fontSize: 'clamp(14px, 3vw, 18px)',
            color: COLORS.textSecondary,
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6',
            padding: '0 16px'
          }}>
            Choose from our comprehensive suite of PDF tools to handle any document task with ease and precision.
          </p>
        </div>
        
        <CategoryFilter 
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 'clamp(16px, 4vw, 32px)',
          marginTop: 'clamp(24px, 6vw, 48px)'
        }}>
          {filteredTools.map((tool, index) => (
            <div
              key={tool.id}
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              <ToolCard 
                tool={tool}
                onClick={handleToolClick}
              />
            </div>
          ))}
        </div>
        
        {filteredTools.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            color: COLORS.textSecondary
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '16px',
              opacity: 0.5
            }}>
              🔍
            </div>
            <p style={{ 
              fontSize: '18px',
              fontWeight: '500'
            }}>
              No tools found in this category.
            </p>
            <p style={{ 
              fontSize: '14px',
              marginTop: '8px',
              opacity: 0.7
            }}>
              Try selecting a different category to explore more tools.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}