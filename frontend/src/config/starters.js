// Starter snippets shown in the editor, one per language id (see backend /languages).
export const DEFAULT_LANGUAGE = "python";

export const STARTERS = {
  python: `# Suite de Fibonacci
def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b


def main():
    result = list(fibonacci(10))
    print("Suite :", result)
    print("Somme :", sum(result))


if __name__ == "__main__":
    main()
`,
  javascript: `// Suite de Fibonacci
function* fibonacci(n) {
  let [a, b] = [0, 1];
  for (let i = 0; i < n; i++) {
    yield a;
    [a, b] = [b, a + b];
  }
}

const result = [...fibonacci(10)];
console.log("Suite :", result);
console.log("Somme :", result.reduce((x, y) => x + y, 0));
`,
};
