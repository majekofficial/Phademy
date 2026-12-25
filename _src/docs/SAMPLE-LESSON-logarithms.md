# Mathematics — Chapter 4: Logarithms

*Phademy sample lesson (Number and Algebra · SS1 tag · WAEC/NECO/UTME). Written for Ibrahim to judge the textbook style.*

## 4.1 Introduction

 Ask a student for 2^3 and he will answer at once: 8. Ask him the reverse question — 2 raised to what power gives 8? — and many will pause. That reverse question is the whole of this chapter. The answer, 3, is called the logarithm of 8 to base 2.

 Logarithms were invented to turn hard multiplication into easy addition, long before calculators. You will not use log tables in the examination hall, but WAEC, NECO and UTME still test the laws every year, and logarithms return later in chemistry, physics and further mathematics. Learn the laws properly here and those topics become much easier.

 

## 4.2 Learning Objectives

 By the end of this chapter you should be able to:

 
 - Change a statement in index form to logarithm form, and back.

 - Apply the laws of logarithms to simplify expressions.

 - Change the base of a logarithm.

 - Solve simple logarithmic and exponential equations.

 - Use logarithms in growth and other applications.

 

 

## 4.3 The Meaning of a Logarithm

 
 If a^x = N, then x is the logarithm of N to base a, written x = log_a N.

 

 Read it this way: log_2 8 = 3 means 2^3 = 8. The base of the logarithm is the base of the power, and the logarithm itself is the index. Whenever you are stuck, go back to this definition and write the index form. It settles most questions in this chapter.

 Example 4.1. Write each of the following in logarithm form: (a) 10^3 = 1000 (b) 3^4 = 81 (c) 5^−2 = 1/25.

 Solution. (a) log_10 1000 = 3. (b) log_3 81 = 4. (c) log_5 (1/25) = −2. Note in (c) that the logarithm is negative because the number is a fraction less than 1. That is normal; do not reject a negative logarithm.

 Example 4.2. Find the value of (a) log_2 32 (b) log_10 0.001 (c) log_7 7 (d) log_9 1.

 Solution. (a) 2^5 = 32, so log_2 32 = 5. (b) 0.001 = 10^−3, so log_10 0.001 = −3. (c) 7^1 = 7, so log_7 7 = 1. (d) 9^0 = 1, so log_9 1 = 0.

 Two results from Example 4.2 hold for every base: log_a a = 1 and log_a 1 = 0. When no base is written, base 10 is understood: log 1000 means log_10 1000. The base must be positive and not equal to 1, and we only take logarithms of positive numbers. There is no logarithm of 0 or of a negative number in this course.

 

## 4.4 The Laws of Logarithms

 The laws of logarithms come straight from the laws of indices in Chapter 3. Because indices add when powers multiply, logarithms add when numbers multiply. There are three laws to know.

 
 Product law: log_a (MN) = log_a M + log_a N

 Quotient law: log_a (M/N) = log_a M − log_a N

 Power law: log_a (M^k) = k log_a M

 

 Take the product law first. Suppose log_a M = p and log_a N = q. Then M = a^p and N = a^q, so MN = a^p × a^q = a^p + q. Therefore log_a (MN) = p + q = log_a M + log_a N. The other two laws follow the same way from the division and power laws of indices. You do not need to reproduce these proofs in the examination, but knowing where the laws come from stops you from inventing laws that do not exist.

 Example 4.3. Simplify (a) log 2 + log 5 (b) log 50 − log 5 (c) 2 log 3.

 Solution. (a) log 2 + log 5 = log (2 × 5) = log 10 = 1. (b) log 50 − log 5 = log (50/5) = log 10 = 1. (c) 2 log 3 = log 3^2 = log 9.

 Notice what the laws do not say. There is no law for log (M + N). log (2 + 3) is log 5, and it is not equal to log 2 + log 3, which is log 6. Students lose marks on this every year. The laws work on multiplication, division and powers inside the logarithm — nothing else.

 

## 4.5 Using the Laws

 Examination questions often give you two values, such as log 2 and log 3, and ask for others. The method is to break the required number into 2s and 3s.

 Example 4.4. Given that log 2 = 0.3010 and log 3 = 0.4771, find (a) log 6 (b) log 12 (c) log 1.5 (d) log 18.

 Solution. (a) log 6 = log (2 × 3) = log 2 + log 3 = 0.3010 + 0.4771 = 0.7781. (b) log 12 = log (2^2 × 3) = 2 log 2 + log 3 = 0.6020 + 0.4771 = 1.0791. (c) log 1.5 = log (3/2) = log 3 − log 2 = 0.4771 − 0.3010 = 0.1761. (d) log 18 = log (2 × 3^2) = log 2 + 2 log 3 = 0.3010 + 0.9542 = 1.2552.

 The same method simplifies expressions in other bases. log_2 8 + log_2 4 = log_2 32 = 5, and log 25 + log 4 = log 100 = 2. Before reaching for a calculator, look for numbers that multiply or divide to a power of the base. In UTME questions, that is usually the trick.

 

## 4.6 Change of Base

 Sometimes the base given is awkward, and we change it to a convenient one, usually base 10.

 
 Change of base: log_a N = log_b N ÷ log_b a, for any suitable base b. In particular, log_a N = log N ÷ log a.

 

 Example 4.5. Evaluate (a) log_4 8 (b) log_9 27.

 Solution. (a) log_4 8 = log 8 ÷ log 4. Write both as powers of 2: log 8 = 3 log 2 and log 4 = 2 log 2, so the answer is 3 log 2 ÷ 2 log 2 = 3/2. (b) log_9 27 = log 27 ÷ log 9 = 3 log 3 ÷ 2 log 3 = 3/2.

 Example 4.6. Given log 2 = 0.3010 and log 7 = 0.8451, find log_2 7.

 Solution. log_2 7 = log 7 ÷ log 2 = 0.8451 ÷ 0.3010 ≈ 2.807. Check the sense of it: 2^2 = 4 and 2^3 = 8, so the power that gives 7 must lie between 2 and 3, nearer to 3. The answer 2.807 is reasonable. Always make this rough check; it catches upside-down division at once.

 

## 4.7 Logarithmic and Exponential Equations

 To solve an equation containing a logarithm, first combine the logarithms into one, using the laws, then change to index form. To solve an equation with the unknown in the power, take logarithms of both sides.

 Example 4.7. Solve log_2 (x + 3) = 4.

 Solution. In index form, x + 3 = 2^4 = 16, so x = 13.

 Example 4.8. Solve log x + log (x − 3) = 1.

 Solution. Combine the logarithms: log [x(x − 3)] = 1. In index form, x(x − 3) = 10^1 = 10, so x^2 − 3x − 10 = 0, which factorises as (x − 5)(x + 2) = 0. Hence x = 5 or x = −2. But log x has no meaning when x is negative, so we reject −2. The answer is x = 5. Check: log 5 + log 2 = log 10 = 1. Correct.

 Example 4.9. Solve 3^x = 20, correct to three decimal places.

 Solution. Take logarithms of both sides: x log 3 = log 20, so x = log 20 ÷ log 3 ≈ 2.727. Again check: 3^2 = 9 and 3^3 = 27, so the answer should lie between 2 and 3. It does.

 When both sides can be written with the same base, indices alone will do: 2^x = 32 gives x = 5 at sight, because 32 = 2^5. Use logarithms only when the bases refuse to match.

 

## 4.8 Applications

 Anything that grows by the same percentage each year leads to a logarithm when we ask how long it will take. Consider a town whose population grows by 5% every year. After n years the population is multiplied by 1.05^n. For the population to double, we need 1.05^n = 2. Taking logarithms, n = log 2 ÷ log 1.05 ≈ 14.2. The town doubles in about 14 years, whatever its present size. Notice that the starting population never entered the calculation — that is the power of the method.

 You will also meet logarithms in chemistry. The pH of a solution is defined by pH = −log [H^+], where [H^+] is the hydrogen-ion concentration. If [H^+] = 10^−5, then pH = −(−5) = 5, an acidic solution. The pH scale is a logarithm scale, which is why a change of 1 in pH means ten times the concentration, not a small step.

 

## 4.9 Worked Examples

 Example 4.10. Simplify log_3 27 − log_3 9.

 Solution. log_3 (27/9) = log_3 3 = 1.

 Example 4.11. If log_a 4 = 2, find a.

 Solution. In index form, a^2 = 4, so a = 2 or a = −2. A base cannot be negative, so a = 2.

 Example 4.12. Solve log_2 x + log_2 (x − 2) = 3.

 Solution. log_2 [x(x − 2)] = 3, so x(x − 2) = 2^3 = 8, giving x^2 − 2x − 8 = 0, that is (x − 4)(x + 2) = 0. Reject x = −2, since log_2 x would be meaningless. Hence x = 4.

 Example 4.13. Express 2 log x − log y as a single logarithm.

 Solution. 2 log x = log x^2, and subtracting log y divides: the result is log (x^2/y).

 

## 4.10 Common Mistakes and Examination Notes

 The commonest error is inventing a law for addition: log (M + N) is not log M + log N. The second is writing log_2 8 = 4, confusing the base with the answer; go back to index form and ask, "2 to what power gives 8?" The third is forgetting to reject negative answers in logarithmic equations, as in Examples 4.8 and 4.12 — examiners set those traps deliberately, and the rejection line earns its own mark.

 Watch also the change-of-base division: log_2 7 is log 7 ÷ log 2, not the other way round. The rough check in Example 4.6 will save you. Finally, when a question gives log 2 = 0.3010, use the value given, even if your calculator shows more figures; the marking scheme is built on the given value.

 

## 4.11 Chapter Summary

 
 log_a N = x means a^x = N.   log_a a = 1;   log_a 1 = 0.

 log (MN) = log M + log N;   log (M/N) = log M − log N;   log (M^k) = k log M.

 Change of base: log_a N = log N ÷ log a.   No base written means base 10.

 

 To solve a logarithmic equation, combine into one logarithm, change to index form, solve, and reject any answer that makes a logarithm meaningless. To solve a^x = N, take logarithms of both sides.

 

## 4.12 Review Questions

 A. Multiple choice

 
 - log_3 81 equals (a) 3 (b) 4 (c) 9 (d) 27

 - log 0.01 equals (a) 2 (b) −2 (c) 0.1 (d) −1

 - log 5 + log 20 equals (a) log 25 (b) 1 (c) 2 (d) log 4

 - If log_2 x = 5, then x equals (a) 10 (b) 25 (c) 32 (d) 64

 - 2 log 5 − log 25 equals (a) 0 (b) 1 (c) log 5 (d) 2

 - log_8 2 equals (a) 3 (b) 1/3 (c) 4 (d) 1/4

 
 B. Short answer

 
 - Write 2^−3 = 1/8 in logarithm form.

 - State the quotient law of logarithms.

 - Given log 2 = 0.3010, find log 8.

 
 C. Theory

 
 - Show that log_a (M/N) = log_a M − log_a N, using the laws of indices.

 - Explain why log (2 + 3) is not equal to log 2 + log 3.

 
 D. Calculation

 
 - Solve log_3 (2x − 1) = 2.

 - Solve log x + log (x + 3) = 1.

 - A town's population grows by 5% each year. Using log 2 = 0.3010 and log 1.05 = 0.0212, find how many years it takes to double.

 

 

## 4.13 Answers

 
 Show answers and explanations
 A. 1 (b): 3^4 = 81. 2 (b): 0.01 = 10^−2. 3 (c): log (5 × 20) = log 100 = 2. 4 (c): x = 2^5 = 32. 5 (a): log 25 − log 25 = 0. 6 (b): log 2 ÷ log 8 = log 2 ÷ 3 log 2 = 1/3.

 B. 7: log_2 (1/8) = −3. 8: log (M/N) = log M − log N. 9: log 8 = 3 log 2 = 0.9030.

 C. 10: Let log_a M = p and log_a N = q. Then M/N = a^p ÷ a^q = a^p − q, so log_a (M/N) = p − q = log_a M − log_a N. 11: log (2 + 3) = log 5, while log 2 + log 3 = log 6 by the product law. Since 5 ≠ 6, the two are not equal; there is no law for the logarithm of a sum.

 D. 12: 2x − 1 = 3^2 = 9, so x = 5. 13: log [x(x + 3)] = 1 gives x^2 + 3x − 10 = 0, that is (x + 5)(x − 2) = 0. Reject x = −5; hence x = 2. 14: n = log 2 ÷ log 1.05 = 0.3010 ÷ 0.0212 ≈ 14.2 years, so about 14 years.
