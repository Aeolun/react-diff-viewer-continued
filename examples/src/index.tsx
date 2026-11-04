import './style.scss';
import {Component, MouseEvent, type JSX} from 'react';

import ReactDiff, {DiffMethod} from '../../src/index';
import logo from '../../logo.png';
import cn from 'classnames';
import {createRoot} from "react-dom/client";

import oldJs from './diff/javascript/old.rjs?raw';
import newJs from './diff/javascript/new.rjs?raw';

import oldYaml from './diff/massive/old.yaml?raw';
import newYaml from './diff/massive/new.yaml?raw';

import oldJson from './diff/json/old.json';
import newJson from './diff/json/new.json';

interface ExampleState {
  splitView?: boolean;
  highlightLine: string[];
  language?: string;
  lineNumbers: boolean;
  theme: 'dark' | 'light';
  enableSyntaxHighlighting?: boolean;
  hideSummary: boolean;
  columnHeaders: boolean;
  compareMethod?: DiffMethod;
  dataType: string;
  customGutter?: boolean;
  infiniteLoading?: boolean;
  loadingElement?: boolean;
  disableWorker?: boolean;
}

const P = (window as any).Prism;

class Example extends Component<{}, ExampleState> {
  public constructor(props: any) {
    super(props);
    this.state = {
      highlightLine: [],
      theme: 'dark',
      splitView: true,
      hideSummary: false,
      columnHeaders: true,
      lineNumbers: true,
      customGutter: false,
      enableSyntaxHighlighting: true,
      dataType: 'javascript',
      compareMethod: DiffMethod.CHARS,
      infiniteLoading: true,
      loadingElement: true,
      disableWorker: false,
    };
  }

  private onLineNumberClick = (
    id: string,
    e: MouseEvent<HTMLTableCellElement>,
  ): void => {
    let highlightLine = [id];
    if (e.shiftKey && this.state.highlightLine.length === 1) {
      const [dir, oldId] = this.state.highlightLine[0]!.split('-');
      const [newDir, newId] = id.split('-');
      if (dir === newDir) {
        highlightLine = [];
        const lowEnd = Math.min(Number(oldId), Number(newId));
        const highEnd = Math.max(Number(oldId), Number(newId));
        for (let i = lowEnd; i <= highEnd; i++) {
          highlightLine.push(`${dir}-${i}`);
        }
      }
    }
    this.setState({
      highlightLine,
    });
  };

  private syntaxHighlight = (str: string): any => {
    if (!str) return;
    const language = P.highlight(str, P.languages.javascript);
    return <span dangerouslySetInnerHTML={{ __html: language }} />;
  };

  public render(): JSX.Element {
    let oldValue: string | Record<string, unknown> = ''
    let newValue: string | Record<string, unknown> = '';
    if (this.state.dataType === 'json') {
      oldValue = oldJson
      newValue = newJson
    } else if (this.state.dataType === 'javascript') {
      oldValue = oldJs
      newValue = newJs
    } else {
      oldValue = oldYaml
      newValue = newYaml
    }

    return (
      <div className="react-diff-viewer-example">
        <div className="radial"></div>
        <div className="banner">
          <div className="img-container">
            <img src={logo} alt="React Diff Viewer Logo" />
          </div>
          <p>
            A simple and beautiful text diff viewer made with{' '}
            <a href="https://github.com/kpdecker/jsdiff" target="_blank">
              Diff{' '}
            </a>
            and{' '}
            <a href="https://reactjs.org" target="_blank">
              React.{' '}
            </a>
            Featuring split view, inline view, word diff, line highlight and
            more.
          </p>
          <p>
            This documentation is for the `next` release branch, e.g. v4.x
          </p>
          <div className="cta">
            <a href="https://github.com/aeolun/react-diff-viewer-continued#install">
              <button type="button" className="btn btn-primary btn-lg">
                Documentation
              </button>
            </a>
          </div>

          <div className="options">
            <div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={this.state.theme === 'dark'}
                  onChange={() => {
                    if (this.state.theme === 'dark') {
                      document.body.classList.add('light');
                    } else {
                      document.body.classList.remove('light');
                    }
                    this.setState({
                      theme: this.state.theme === 'dark' ? 'light' : 'dark',
                    });
                  }}
                />
                <span className="slider round"></span>
              </label>
              <span>Dark theme</span>
            </div>
            <div>
              <label className={'switch'}>
                <input
                  type="checkbox"
                  checked={this.state.splitView}
                  onChange={() => {
                    this.setState({
                      splitView: !this.state.splitView,
                    });
                  }}
                />
                <span className="slider round"></span>
              </label>
              <span>Split pane</span>
            </div>
            <div>
              <label className={'switch'}>
                <input
                  type="checkbox"
                  checked={this.state.enableSyntaxHighlighting}
                  onChange={() => {
                    this.setState({
                      enableSyntaxHighlighting:
                        !this.state.enableSyntaxHighlighting,
                    });
                  }}
                />
                <span className="slider round"></span>
              </label>
              <span>Syntax highlighting</span>
            </div>
            <div>
              <label className={'switch'}>
                <input
                  type="checkbox"
                  checked={!this.state.hideSummary}
                  onChange={() => {
                    this.setState({
                      hideSummary: !this.state.hideSummary,
                    });
                  }}
                />
                <span className="slider round"></span>
              </label>
              <span>Show Summary</span>
            </div>
            <div>
              <label className={'switch'}>
                <input
                  type="checkbox"
                  checked={this.state.columnHeaders}
                  onChange={() => {
                    this.setState({
                      columnHeaders:
                        !this.state.columnHeaders,
                    });
                  }}
                />
                <span className="slider round"></span>
              </label>
              <span>Column Headers</span>
            </div>
            <div>
              <label className={'switch'}>
                <input
                  type="checkbox"
                  checked={this.state.customGutter}
                  onChange={() => {
                    this.setState({
                      customGutter: !this.state.customGutter,
                    });
                  }}
                />
                <span className="slider round"></span>
              </label>
              <span>Custom gutter</span>
            </div>
            <div>
              <label className={'switch'}>
                <input
                  type="checkbox"
                  checked={this.state.lineNumbers}
                  onChange={() => {
                    this.setState({
                      lineNumbers: !this.state.lineNumbers,
                    });
                  }}
                />
                <span className="slider round"></span>
              </label>
              <span>Line Numbers</span>
            </div>
            <div>
              <label className={'switch'}>
                <input
                  type="checkbox"
                  checked={this.state.infiniteLoading}
                  onChange={() => {
                    this.setState({
                      infiniteLoading: !this.state.infiniteLoading,
                    });
                  }}
                />
                <span className="slider round"></span>
              </label>
              <span>Infinite Loading</span>
            </div>
            <div>
              <label className={'switch'}>
                <input
                  type="checkbox"
                  checked={this.state.loadingElement}
                  onChange={() => {
                    this.setState({
                      loadingElement: !this.state.loadingElement,
                    });
                  }}
                />
                <span className="slider round"></span>
              </label>
              <span>Show Loading Text</span>
            </div>
            <div>
              <label className={'switch'}>
                <input
                  type="checkbox"
                  checked={this.state.disableWorker}
                  onChange={() => {
                    this.setState({
                      disableWorker: !this.state.disableWorker,
                    });
                  }}
                />
                <span className="slider round"></span>
              </label>
              <span>Disable Worker</span>
            </div>
            <div>
              <label className={'select'}>
                <select
                  value={this.state.dataType}
                  onChange={(e) => {
                    const newDataType = e.currentTarget.value;
                    let newCompareMethod = this.state.compareMethod;
                    if (newDataType === 'json') {
                      newCompareMethod = DiffMethod.JSON;
                    } else if (newDataType === 'yaml') {
                      newCompareMethod = DiffMethod.YAML;
                    } else if (this.state.compareMethod === DiffMethod.JSON || this.state.compareMethod === DiffMethod.YAML) {
                      newCompareMethod = DiffMethod.CHARS;
                    }
                    this.setState({
                      dataType: newDataType,
                      compareMethod: newCompareMethod
                    });
                  }}
                >
                  <option>javascript</option>
                  <option>json</option>
                  <option>yaml</option>
                </select>
              </label>
              <span>Data</span>
            </div>
            <div>
              <label className={'select'}>
                <select
                  value={this.state.compareMethod}
                  onChange={(e) => {
                    this.setState({
                      compareMethod: e.currentTarget.value as DiffMethod
                    });
                  }}
                  disabled={this.state.dataType === 'json' || this.state.dataType === 'yaml'}
                >
                  <option value={DiffMethod.CHARS}>Characters</option>
                  <option value={DiffMethod.WORDS}>Words</option>
                  <option value={DiffMethod.WORDS_WITH_SPACE}>Words with space</option>
                  <option value={DiffMethod.LINES}>Lines</option>
                  <option value={DiffMethod.TRIMMED_LINES}>Trimmed lines</option>
                  <option value={DiffMethod.SENTENCES}>Sentences</option>
                  <option value={DiffMethod.CSS}>CSS</option>
                  <option value={DiffMethod.JSON}>JSON</option>
                  <option value={DiffMethod.YAML}>YAML</option>
                </select>
              </label>
              <span>Diff method</span>
            </div>
          </div>
        </div>
        <div className="diff-viewer">
          <ReactDiff
            highlightLines={this.state.highlightLine}
            onLineNumberClick={this.onLineNumberClick}
            alwaysShowLines={['L-30']}
            extraLinesSurroundingDiff={1}
            hideLineNumbers={!this.state.lineNumbers}
            oldValue={oldValue}
            compareMethod={this.state.compareMethod}
            splitView={this.state.splitView}
            newValue={newValue}
            renderGutter={
              this.state.customGutter
                ? (diffData) => {
                    return (
                      <td
                        className={
                          diffData.type !== undefined
                            ? cn(diffData.styles.gutter)
                            : cn(
                                diffData.styles.gutter,
                                diffData.styles.emptyGutter,
                                {},
                              )
                        }
                        title={'extra info'}
                      >
                        <pre className={cn(diffData.styles.lineNumber, {})}>
                          {diffData.type == 3
                            ? 'CHG'
                            : diffData.type == 2
                            ? 'DEL'
                            : diffData.type == 1
                            ? 'ADD'
                            : diffData.type
                            ? '==='
                            : undefined}
                        </pre>
                      </td>
                    );
                  }
                : undefined
            }
            renderContent={
              this.state.enableSyntaxHighlighting
                ? this.syntaxHighlight
                : undefined
            }
            useDarkTheme={this.state.theme === 'dark'}
            hideSummary={this.state.hideSummary}
            showDiffNavigation
            summary={this.state.compareMethod === DiffMethod.JSON ? 'package.json' : 'webpack.config.js'}
            leftTitle={this.state.columnHeaders ? `master@2178133 - pushed 2 hours ago.` : undefined}
            rightTitle={this.state.columnHeaders ? `master@64207ee - pushed 13 hours ago.` : undefined}
            infiniteLoading={this.state.infiniteLoading ? {
              pageSize: 20,
              containerHeight: '70vh'
            } : undefined}
            disableWorker={this.state.disableWorker}
            loadingElement={this.state.loadingElement ? (() => (
              <div style={{
                width: '100%',
                height: '100%',
                position: 'absolute',
                zIndex: '1',
                background: '#00000061'
              }}>
                <p style={{ position: 'absolute', top: '50%', right: '50%', transform: 'translate(50%,-50%)', color: '#fff', fontSize: '16px', fontWeight: 'bold' }}>
                  Loading diff...
                </p>
              </div>
            )) : undefined}
          />
        </div>
        <footer>
          Originally made with 💓 by{' '}
          <a href="https://praneshravi.in" target="_blank">
            Pranesh Ravi
          </a>{' '}
          and extended by{' '}
          <a href="https://serial-experiments.com" target="_blank">
            Bart Riepe
          </a>
        </footer>
      </div>
    );
  }
}

const root = createRoot(document.getElementById('app')!);
root.render(<Example />);
