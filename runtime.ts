// runtime.ts
import { Morphism, BASIS_SIZE, MORPHISM_NAMES } from "./basis.ts";
import { T } from "./tensor.ts";

// A "derivation" is a sequence of morphisms representing a computation.
export type Derivation = Morphism[];

// The state of the computational field. A vector in the 7D space.
export type Field = Float32Array;

// A simplified representation of data for this prototype.
// deno-lint-ignore no-explicit-any
type SigmaValue = any;

/**
 * The λ⁷ Tensor Processor.
 * Evaluates derivations by moving through the 7D holographic space.
 */
export class λ7Runtime {
  public field: Field;
  
  constructor() {
    // The field always starts at the Identity "origin".
    this.field = new Float32Array(BASIS_SIZE);
    this.field[Morphism.I] = 1.0;
  }

  /**
   * Evaluates a derivation sequence against an input value.
   * This version uses the Interaction Tensor `T` to determine the outcome.
   */
  eval(derivation: Derivation, input: SigmaValue): SigmaValue {
    console.log(`[Runtime] Evaluating derivation: [${derivation.map(m => MORPHISM_NAMES[m]).join(", ")}]`);
    
    // The "meaning" of the derivation is calculated by folding the sequence using the tensor.
    // We start in the Identity state.
    let finalState: Morphism = Morphism.I;
    for (const nextMorphism of derivation) {
        const result = T[finalState][nextMorphism];
        if (result === null) {
            // If the interaction is not defined, for this prototype, we'll just assume
            // the last valid state is carried over, but log a warning.
            // A more complex runtime might throw an error or have other rules.
            console.warn(`[Runtime] Warning: Interaction T[${MORPHISM_NAMES[finalState]}][${MORPHISM_NAMES[nextMorphism]}] is undefined. State remains ${MORPHISM_NAMES[finalState]}.`);
        } else {
            finalState = result;
        }
    }
    console.log(`[Runtime] Final state resolved to: ${MORPHISM_NAMES[finalState]}`);


    // Now, apply the "meaning" of the final state to the input value.
    // This is where the semantics of the final morphism are executed.
    let output: SigmaValue;
    switch(finalState) {
        case Morphism.I:
            output = input;
            break;
        case Morphism.Not:
            output = !input;
            break;
        // Other cases would be handled here...
        default:
            console.warn(`[Runtime] Warning: Execution semantic for final state '${MORPHISM_NAMES[finalState]}' is not implemented. Returning input.`);
            output = input;
            break;
    }
    
    // Update the field visualization to the final collapsed state.
    this.field.fill(0);
    this.field[finalState] = 1.0;
    
    console.log(`[Runtime] Evaluation finished.`);
    return output;
  }

  /**
   * Prints the current state of the 7D field.
   */
  printField() {
    const components = [];
    for (let i = 0; i < BASIS_SIZE; i++) {
        if (this.field[i] > 0) {
            components.push(`${this.field[i].toFixed(2)}|${MORPHISM_NAMES[i as Morphism]}⟩`);
        }
    }
    console.log(`[Field] |ψ⟩ = ${components.join(" + ")}`);
  }
}
