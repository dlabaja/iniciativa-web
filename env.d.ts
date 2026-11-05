import type * as CSS from 'csstype';

declare global {
    namespace astroHTML.JSX {
        interface CSSProperties extends CSS.Properties<string | number> {} // typovanej style
    }
    type AstroNode = AstroComponentFactory
}