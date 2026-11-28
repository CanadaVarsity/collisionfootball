import CompilerLogic from './CompilerLogic.js';
import AppView from './components/AppView.jsx';

/** The Collision Football compiler: state and logic from CompilerLogic, layout from AppView. */
export default class App extends CompilerLogic {
  render() {
    return <AppView v={this.renderVals()} />;
  }
}
