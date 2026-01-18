import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';
import { useStore } from '../store/useStore';
import { Sidebar } from '../components/Sidebar';
import { 
  FaPlay, 
  FaStop, 
  FaUpload, 
  FaDownload, 
  FaCode,
  FaCompass,
  FaBatteryThreeQuarters,
  FaMountain,
  FaChevronUp,
  FaChevronDown
} from 'react-icons/fa';

export const WorkspaceScreen: React.FC = () => {
  // Register custom blocks and generators once
  useMemo(() => {
    // Motion: takeoff
    if (!(Blockly.Blocks as any)['takeoff']) {
      (Blockly.Blocks as any)['takeoff'] = {
        init: function (this: any) {
          this.appendDummyInput().appendField('Take Off to')
            .appendField(new Blockly.FieldNumber(1.5, 0, 100, 0.1), 'ALT')
            .appendField('m');
          this.setPreviousStatement(true, null);
          this.setNextStatement(true, null);
          this.setColour(210);
        },
      } as any;
      javascriptGenerator.forBlock['takeoff'] = (block) => {
        const alt = block.getFieldValue('ALT');
        return `drone.takeOff(${alt});\n`;
      };
    }

    // Motion: land
    if (!(Blockly.Blocks as any)['land']) {
      (Blockly.Blocks as any)['land'] = {
        init: function (this: any) {
          this.appendDummyInput().appendField('Land');
          this.setPreviousStatement(true, null);
          this.setNextStatement(true, null);
          this.setColour(210);
        },
      } as any;
      javascriptGenerator.forBlock['land'] = () => 'drone.land();\n';
    }

    // Motion: move_forward
    if (!(Blockly.Blocks as any)['move_forward']) {
      (Blockly.Blocks as any)['move_forward'] = {
        init: function (this: any) {
          this.appendDummyInput().appendField('Move Forward by')
            .appendField(new Blockly.FieldNumber(10, 0, 10000, 1), 'DIST')
            .appendField('cm');
          this.setPreviousStatement(true, null);
          this.setNextStatement(true, null);
          this.setColour(210);
        },
      } as any;
      javascriptGenerator.forBlock['move_forward'] = (block) => {
        const d = block.getFieldValue('DIST');
        return `drone.moveForward(${d});\n`;
      };
    }

    // Motion: rotate
    if (!(Blockly.Blocks as any)['rotate']) {
      (Blockly.Blocks as any)['rotate'] = {
        init: function (this: any) {
          this.appendDummyInput().appendField('Rotate')
            .appendField(new Blockly.FieldNumber(90, 0, 360, 1), 'ANGLE')
            .appendField('deg');
          this.setPreviousStatement(true, null);
          this.setNextStatement(true, null);
          this.setColour(210);
        },
      } as any;
      javascriptGenerator.forBlock['rotate'] = (block) => {
        const a = block.getFieldValue('ANGLE');
        return `drone.rotate(${a});\n`;
      };
    }

    // Sensors: read_altitude (output number)
    if (!(Blockly.Blocks as any)['read_altitude']) {
      (Blockly.Blocks as any)['read_altitude'] = {
        init: function (this: any) {
          this.appendDummyInput().appendField('Read Altitude (m)');
          this.setOutput(true, 'Number');
          this.setColour(120);
        },
      } as any;
      javascriptGenerator.forBlock['read_altitude'] = () => ['sensors.getAltitude()', (javascriptGenerator as any).ORDER_ATOMIC || 0];
    }

    // Sensors: get_battery (output number)
    if (!(Blockly.Blocks as any)['get_battery']) {
      (Blockly.Blocks as any)['get_battery'] = {
        init: function (this: any) {
          this.appendDummyInput().appendField('Get Battery Level (%)');
          this.setOutput(true, 'Number');
          this.setColour(120);
        },
      } as any;
      javascriptGenerator.forBlock['get_battery'] = () => ['sensors.getBattery()', (javascriptGenerator as any).ORDER_ATOMIC || 0];
    }

    // Sensors: detect_obstacle (output boolean)
    if (!(Blockly.Blocks as any)['detect_obstacle']) {
      (Blockly.Blocks as any)['detect_obstacle'] = {
        init: function (this: any) {
          this.appendDummyInput().appendField('Detect Obstacle');
          this.setOutput(true, 'Boolean');
          this.setColour(120);
        },
      } as any;
      javascriptGenerator.forBlock['detect_obstacle'] = () => ['sensors.getDistance() < 50', (javascriptGenerator as any).ORDER_ATOMIC || 0];
    }

    // Control: wait
    if (!(Blockly.Blocks as any)['wait']) {
      (Blockly.Blocks as any)['wait'] = {
        init: function (this: any) {
          this.appendDummyInput().appendField('Wait')
            .appendField(new Blockly.FieldNumber(1, 0, 3600, 0.1), 'SECS')
            .appendField('second');
          this.setPreviousStatement(true, null);
          this.setNextStatement(true, null);
          this.setColour(30);
        },
      } as any;
      javascriptGenerator.forBlock['wait'] = (block) => {
        const s = block.getFieldValue('SECS');
        return `wait(${s});\n`;
      };
    }

    // Control: set_speed
    if (!(Blockly.Blocks as any)['set_speed']) {
      (Blockly.Blocks as any)['set_speed'] = {
        init: function (this: any) {
          this.appendDummyInput().appendField('Set Speed to')
            .appendField(new Blockly.FieldNumber(50, 0, 100, 1), 'SPD');
          this.setPreviousStatement(true, null);
          this.setNextStatement(true, null);
          this.setColour(30);
        },
      } as any;
      javascriptGenerator.forBlock['set_speed'] = (block) => {
        const v = block.getFieldValue('SPD');
        return `drone.setSpeed(${v});\n`;
      };
    }
  }, []);

  const blocklyDiv = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);
  const navigate = useNavigate();
  const { telemetry, updateTelemetry, consoleLogs } = useStore();
  const [consoleOpen, setConsoleOpen] = useState(true);

  useEffect(() => {
    if (blocklyDiv.current && !workspaceRef.current) {
      // Initialize Blockly workspace
      const workspace = Blockly.inject(blocklyDiv.current, {
        toolbox: {
          kind: 'categoryToolbox',
          contents: [], // Empty toolbox - we use our custom left panel
        },
        grid: {
          spacing: 20,
          length: 3,
          colour: '#ccc',
          snap: true,
        },
        zoom: {
          controls: true,
          wheel: true,
          startScale: 1.0,
          maxScale: 3,
          minScale: 0.3,
          scaleSpeed: 1.2,
        },
      });

      workspaceRef.current = workspace;

      // Generate initial code
      const code = javascriptGenerator.workspaceToCode(workspace);
      console.log('Generated code:', code);

      // Listen for workspace changes
      workspace.addChangeListener(() => {
        javascriptGenerator.workspaceToCode(workspace);
        // Code generation handled in handleGenerateCode
      });
    }

    return () => {
      if (workspaceRef.current) {
        workspaceRef.current.dispose();
        workspaceRef.current = null;
      }
    };
  }, []);

  // Simulate telemetry updates
  useEffect(() => {
    const interval = setInterval(() => {
      updateTelemetry({
        pitch: parseFloat((Math.random() * 10 - 5).toFixed(1)),
        roll: parseFloat((Math.random() * 10 - 5).toFixed(1)),
        yaw: parseFloat((Math.random() * 360).toFixed(1)),
        battery: Math.max(0, Math.min(100, telemetry.battery + (Math.random() * 2 - 1))),
        altitude: parseFloat((Math.random() * 3 + 0.5).toFixed(1)),
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [telemetry.battery, updateTelemetry]);

  const handleGenerateCode = () => {
    if (workspaceRef.current) {
      // Generate code from Blockly workspace
      // TODO: Convert to C++ and Python using proper generators
      javascriptGenerator.workspaceToCode(workspaceRef.current);
      // For now, using mock code from store
      navigate('/code-view');
    }
  };

  // Function to add a block to the workspace
  const addBlockToWorkspace = (blockType: string) => {
    if (workspaceRef.current) {
      const workspace = workspaceRef.current;
      const block = workspace.newBlock(blockType);
      
      // Position the block in the center of the visible area
      const metrics = workspace.getMetrics();
      const scrollX = workspace.scrollX;
      const scrollY = workspace.scrollY;
      
      // Calculate center position accounting for scroll
      const x = scrollX + metrics.viewWidth / 2;
      const y = scrollY + metrics.viewHeight / 2;
      
      // Position the block
      block.moveBy(x, y);
      
      // Initialize and render
      block.initSvg();
      block.render();
      
      // Trigger change event
      Blockly.Events.fire(new Blockly.Events.BlockCreate(block));
    }
  };

  return (
    <div className="h-screen w-screen bg-white flex overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        {/* Header with action buttons */}
        <div className="h-12 bg-white border-b border-gray-200 flex items-center justify-end gap-3 px-4">
          <button className="p-2 text-green-600 hover:bg-gray-100 rounded">
            <FaPlay />
          </button>
          <button className="p-2 text-red-600 hover:bg-gray-100 rounded">
            <FaStop />
          </button>
          <button className="p-2 text-blue-600 hover:bg-gray-100 rounded">
            <FaUpload />
          </button>
          <button className="p-2 text-blue-600 hover:bg-gray-100 rounded">
            <FaDownload />
          </button>
          <button
            onClick={handleGenerateCode}
            className="p-2 text-blue-600 hover:bg-gray-100 rounded"
          >
            <FaCode />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Left Panel - Visual categories list (non-interactive) */}
          <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 overflow-y-auto">
            <h3 className="font-semibold text-gray-800 mb-4">Block Categories</h3>
            
            <div className="space-y-4">
              {/* Motion */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-blue-600">Motion</h4>
                  <FaChevronUp className="text-xs text-gray-500" />
                </div>
                <div className="space-y-2">
                  <button onClick={() => addBlockToWorkspace('takeoff')} className="w-full text-left px-3 py-2 bg-blue-100 text-blue-800 rounded text-sm hover:bg-blue-200 transition-colors">
                    Take Off
                  </button>
                  <button onClick={() => addBlockToWorkspace('land')} className="w-full text-left px-3 py-2 bg-blue-100 text-blue-800 rounded text-sm hover:bg-blue-200 transition-colors">
                    Land
                  </button>
                  <button onClick={() => addBlockToWorkspace('move_forward')} className="w-full text-left px-3 py-2 bg-blue-100 text-blue-800 rounded text-sm hover:bg-blue-200 transition-colors">
                    Move Forward by (10) cm
                  </button>
                  <button onClick={() => addBlockToWorkspace('rotate')} className="w-full text-left px-3 py-2 bg-blue-100 text-blue-800 rounded text-sm hover:bg-blue-200 transition-colors">
                    Rotate (90) deg
                  </button>
                </div>
              </div>

              {/* Sensors */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-green-600">Sensors</h4>
                  <FaChevronUp className="text-xs text-gray-500" />
                </div>
                <div className="space-y-2">
                  <button onClick={() => addBlockToWorkspace('read_altitude')} className="w-full text-left px-3 py-2 bg-green-100 text-green-800 rounded text-sm hover:bg-green-200 transition-colors">
                    Read Altitude
                  </button>
                  <button onClick={() => addBlockToWorkspace('get_battery')} className="w-full text-left px-3 py-2 bg-green-100 text-green-800 rounded text-sm hover:bg-green-200 transition-colors">
                    Get Battery Level
                  </button>
                  <button onClick={() => addBlockToWorkspace('detect_obstacle')} className="w-full text-left px-3 py-2 bg-green-100 text-green-800 rounded text-sm hover:bg-green-200 transition-colors">
                    Detect Obstacle
                  </button>
                </div>
              </div>

              {/* Control */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-orange-600">Control</h4>
                  <FaChevronUp className="text-xs text-gray-500" />
                </div>
                <div className="space-y-2">
                  <button onClick={() => addBlockToWorkspace('controls_if')} className="w-full text-left px-3 py-2 bg-orange-100 text-orange-800 rounded text-sm hover:bg-orange-200 transition-colors">
                    If (condition) then
                  </button>
                  <button onClick={() => addBlockToWorkspace('wait')} className="w-full text-left px-3 py-2 bg-orange-100 text-orange-800 rounded text-sm hover:bg-orange-200 transition-colors">
                    Wait (1) second
                  </button>
                  <button onClick={() => addBlockToWorkspace('set_speed')} className="w-full text-left px-3 py-2 bg-orange-100 text-orange-800 rounded text-sm hover:bg-orange-200 transition-colors">
                    Set Speed to (50)
                  </button>
                </div>
              </div>

              {/* Loops */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-purple-600">Loops</h4>
                  <FaChevronUp className="text-xs text-gray-500" />
                </div>
                <div className="space-y-2">
                  <button onClick={() => addBlockToWorkspace('controls_repeat')} className="w-full text-left px-3 py-2 bg-purple-100 text-purple-800 rounded text-sm hover:bg-purple-200 transition-colors">
                    Repeat (4) times
                  </button>
                  <button onClick={() => addBlockToWorkspace('controls_whileUntil')} className="w-full text-left px-3 py-2 bg-purple-100 text-purple-800 rounded text-sm hover:bg-purple-200 transition-colors">
                    While (condition) do
                  </button>
                </div>
              </div>

              {/* Variables */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-yellow-600">Variables</h4>
                  <FaChevronUp className="text-xs text-gray-500" />
                </div>
                <div className="space-y-2">
                  <button onClick={() => addBlockToWorkspace('variables_set')} className="w-full text-left px-3 py-2 bg-yellow-100 text-yellow-800 rounded text-sm hover:bg-yellow-200 transition-colors">
                    Set variable to (0)
                  </button>
                  <button onClick={() => addBlockToWorkspace('math_change')} className="w-full text-left px-3 py-2 bg-yellow-100 text-yellow-800 rounded text-sm hover:bg-yellow-200 transition-colors">
                    Change variable by (1)
                  </button>
                </div>
              </div>

              {/* Custom Blocks */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-red-600">Custom Blocks</h4>
                  <FaChevronUp className="text-xs text-gray-500" />
                </div>
                <div className="space-y-2">
                  <button onClick={() => addBlockToWorkspace('procedures_defnoreturn')} className="w-full text-left px-3 py-2 bg-red-100 text-red-800 rounded text-sm hover:bg-red-200 transition-colors">
                    Define My Function
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Center - Blockly Canvas + Console stacked */}
          <div className="flex-1 flex flex-col">
            <div className="relative flex-1 border-r border-gray-200">
              <style>{`
                .blocklyToolboxDiv {
                  display: none !important;
                }
                .blocklyFlyout {
                  display: none !important;
                }
              `}</style>
              <div
                ref={blocklyDiv}
                className="absolute inset-0"
                style={{ minHeight: '100%' }}
              />
              {!workspaceRef.current && (
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  <p className="text-lg">Drag & Drop Blocks Here</p>
                </div>
              )}
            </div>
            {/* Console Log inside center column */}
            <div className={`border-t border-gray-200 bg-white ${consoleOpen ? 'h-48' : 'h-8'}`}>
              <button
                onClick={() => setConsoleOpen(!consoleOpen)}
                className="w-full px-4 py-2 flex items-center justify-between text-left hover:bg-gray-50"
              >
                <span className="font-semibold text-gray-800">Console Log</span>
                {consoleOpen ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {consoleOpen && (
                <div className="px-4 pb-4 overflow-y-auto h-40 font-mono text-xs">
                  {consoleLogs.map((log) => (
                    <div key={log.id} className="flex items-start gap-2 mb-2">
                      <span className={`w-2 h-2 rounded-full mt-1.5 ${
                        log.type === 'info' ? 'bg-blue-500' :
                        log.type === 'warning' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}></span>
                      <span className="flex-1 text-gray-700">{log.message}</span>
                      <span className="text-gray-500">{log.timestamp}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Telemetry & Project Details */}
          <div className="w-80 bg-gray-50 border-l border-gray-200 p-4 overflow-y-auto">
            {/* Live Drone Data */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-4">Live Drone Data</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FaCompass className="text-gray-500" />
                    <span className="text-sm text-gray-600">Pitch:</span>
                  </div>
                  <span className="font-semibold text-gray-800">{telemetry.pitch} deg</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FaCompass className="text-gray-500" />
                    <span className="text-sm text-gray-600">Roll:</span>
                  </div>
                  <span className="font-semibold text-gray-800">{telemetry.roll} deg</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FaCompass className="text-gray-500" />
                    <span className="text-sm text-gray-600">Yaw:</span>
                  </div>
                  <span className="font-semibold text-gray-800">{telemetry.yaw} deg</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FaBatteryThreeQuarters className="text-gray-500" />
                    <span className="text-sm text-gray-600">Battery:</span>
                  </div>
                  <span className="font-semibold text-gray-800">{Math.round(telemetry.battery)} %</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FaMountain className="text-gray-500" />
                    <span className="text-sm text-gray-600">Altitude:</span>
                  </div>
                  <span className="font-semibold text-gray-800">{telemetry.altitude} m</span>
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Project Details</h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-gray-600">Project Name:</span>
                  <p className="font-medium text-gray-800">Drone Mission Alpha</p>
                </div>
                <div>
                  <span className="text-gray-600">Status:</span>
                  <p className="font-medium text-gray-800">Idle</p>
                </div>
                <div>
                  <span className="text-gray-600">Last Saved:</span>
                  <p className="font-medium text-gray-800">2023-10-26 14:30</p>
                </div>
                <div>
                  <span className="text-gray-600">Drone ID:</span>
                  <p className="font-medium text-gray-800">PX-001</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Console moved inside center panel */}
      </div>
    </div>
  );
};

