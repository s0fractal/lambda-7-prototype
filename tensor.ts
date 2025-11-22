// tensor.ts
import { Morphism, BASIS_SIZE } from "./basis.ts";

/**
 * This represents a simplified 2D slice of the full Tᵢⱼₖ tensor.
 * It defines the resulting morphism when `Morphism[row]` is followed by `Morphism[col]`.
 * This is a "transition matrix" for our derivation sequence.
 * 
 * T[current_state][next_morphism_in_sequence] -> resulting_state
 */
export const T: (Morphism | null)[][] = Array(BASIS_SIZE).fill(null).map(() => Array(BASIS_SIZE).fill(null));

// --- Define the "physics" (interaction rules) ---

// 1. Identity is the neutral element. Applying anything to I results in that thing.
// I -> X = X
for (let i = 0; i < BASIS_SIZE; i++) {
    T[Morphism.I][i] = i as Morphism;
}

// 2. Anything followed by Identity doesn't change.
// X -> I = X
for (let i = 0; i < BASIS_SIZE; i++) {
    T[i][Morphism.I] = i as Morphism;
}

// 3. Double negation rule: ¬(¬X) -> X (or Identity in our state model)
// Not -> Not = I
T[Morphism.Not][Morphism.Not] = Morphism.I;

// 4. Identity Application rule: (λx.x)(A) -> A.
// The sequence [Lambda, Apply] resolves to Identity.
// Lambda -> Apply = I
T[Morphism.Lambda][Morphism.Apply] = Morphism.I;


// --- Helper function to print the matrix for debugging ---
export function printTensor(tensor: (Morphism | null)[][]) {
    console.log("--- Interaction Tensor T ---");
    let header = "      ";
    for (let i = 0; i < BASIS_SIZE; i++) {
        header += `${i}`.padEnd(5);
    }
    console.log(header);
    console.log("    " + "—".repeat(BASIS_SIZE * 5));
    
    tensor.forEach((row, i) => {
        let rowStr = `  ${i} | `;
        row.forEach(val => {
            rowStr += `${val === null ? "." : String(val)}`.padEnd(5);
        });
        console.log(rowStr);
    });
    console.log("--------------------------");
}
