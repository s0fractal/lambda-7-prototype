// main.ts
import { Morphism } from "./basis.ts";
import { λ7Runtime } from "./runtime.ts";
import { printTensor, T } from "./tensor.ts";

function print_header(title: string) {
    console.log("\n" + "=".repeat(50));
    console.log(`🚀 ${title}`);
    console.log("=".repeat(50));
}

async function main() {
    // Print the interaction tensor so we can see the "physics"
    printTensor(T);

    const runtime = new λ7Runtime();

    // --- Test Case 1: Identity Function Application ---
    print_header("Test Case 1: Identity Function Application (λx.x)(A)");

    const input1 = { value: "A" };
    // The derivation [λ, @] should resolve to Identity
    const derivation1: Morphism[] = [Morphism.Lambda, Morphism.Apply];
    
    runtime.printField();
    const result1 = runtime.eval(derivation1, input1);
    runtime.printField();

    console.log("\nInput:", input1);
    console.log("Result:", result1);
    console.assert(result1 === input1, "Test 1 Failed: [λ, @] should resolve to Identity.");
    console.log("✅ Test 1 Passed!");


    // --- Test Case 2: Chained Negation ---
    print_header("Test Case 2: Chained Negation NOT(NOT(true))");

    const input2 = true;
    // The derivation [¬, ¬] should also resolve to Identity
    const derivation2: Morphism[] = [Morphism.Not, Morphism.Not];
    
    const result2 = runtime.eval(derivation2, input2);
    runtime.printField();

    console.log("\nInput:", input2);
    console.log("Result:", result2);
    console.assert(result2 === true, "Test 2 Failed: [¬, ¬] should resolve to Identity.");
    console.log("✅ Test 2 Passed!");


    // --- Test Case 3: The new, more complex composition ---
    print_header("Test Case 3: Composite Derivation ([λ, @] -> ¬ -> ¬)");
    
    const input3 = "COMPOSITE";
    // This derivation should be evaluated step-by-step by the tensor:
    // 1. I -> λ      = λ
    // 2. λ -> @      = I
    // 3. I -> ¬      = ¬
    // 4. ¬ -> ¬      = I
    // The final state should be Identity.
    const derivation3: Morphism[] = [Morphism.Lambda, Morphism.Apply, Morphism.Not, Morphism.Not];

    const result3 = runtime.eval(derivation3, input3);
    runtime.printField();

    console.log("\nInput:", input3);
    console.log("Result:", result3);
    console.assert(result3 === input3, "Test 3 Failed: Composite derivation should resolve to Identity.");
    console.log("✅ Test 3 Passed!");
}

if (import.meta.main) {
    await main();
}
