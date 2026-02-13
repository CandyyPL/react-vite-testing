type Props = {
  name: string | undefined;
};

const Greeting = (props: Props) => {
  return <h1 data-testid="greeting">Hello, {props.name || "World"}!</h1>;
};

export default Greeting;
