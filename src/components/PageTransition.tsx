// ===================================================
// SussyBaka - Page Transition with Medieval Knight Army
// ===================================================

import { useAppContext } from '../context/AppContext';

export const PageTransition: React.FC = () => {
    const { isTransitioning, currentFact } = useAppContext();

    if (!isTransitioning) return null;

    return (
        <div className="page-transition">
            <div className="page-transition__overlay">
                {/* Train of Medieval Knights running */}
                <div className="soldier-train">
                    {/* Knight 1 - Leader */}
                    <div className="soldier-runner soldier-runner--1">
                        <div className="soldier">
                            <div className="medieval-knight">
                                <div className="knight__helmet"></div>
                                <div className="knight__body"></div>
                                <div className="knight__cape"></div>
                                <div className="knight__legs">
                                    <div className="knight__leg-left"></div>
                                    <div className="knight__leg-right"></div>
                                </div>
                                <div className="knight__sword">
                                    <div className="knight__sword-hilt"></div>
                                    <div className="knight__sword-guard"></div>
                                    <div className="knight__sword-blade"></div>
                                </div>
                                <div className="knight__shield"></div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Knight 2 */}
                    <div className="soldier-runner soldier-runner--2">
                        <div className="soldier">
                            <div className="medieval-knight medieval-knight--blue">
                                <div className="knight__helmet"></div>
                                <div className="knight__body"></div>
                                <div className="knight__cape knight__cape--blue"></div>
                                <div className="knight__legs">
                                    <div className="knight__leg-left"></div>
                                    <div className="knight__leg-right"></div>
                                </div>
                                <div className="knight__sword">
                                    <div className="knight__sword-hilt"></div>
                                    <div className="knight__sword-guard"></div>
                                    <div className="knight__sword-blade"></div>
                                </div>
                                <div className="knight__shield"></div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Knight 3 */}
                    <div className="soldier-runner soldier-runner--3">
                        <div className="soldier">
                            <div className="medieval-knight medieval-knight--gold">
                                <div className="knight__helmet"></div>
                                <div className="knight__body"></div>
                                <div className="knight__cape knight__cape--gold"></div>
                                <div className="knight__legs">
                                    <div className="knight__leg-left"></div>
                                    <div className="knight__leg-right"></div>
                                </div>
                                <div className="knight__sword">
                                    <div className="knight__sword-hilt"></div>
                                    <div className="knight__sword-guard"></div>
                                    <div className="knight__sword-blade"></div>
                                </div>
                                <div className="knight__shield"></div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Knight 4 */}
                    <div className="soldier-runner soldier-runner--4">
                        <div className="soldier">
                            <div className="medieval-knight medieval-knight--purple">
                                <div className="knight__helmet"></div>
                                <div className="knight__body"></div>
                                <div className="knight__cape knight__cape--purple"></div>
                                <div className="knight__legs">
                                    <div className="knight__leg-left"></div>
                                    <div className="knight__leg-right"></div>
                                </div>
                                <div className="knight__sword">
                                    <div className="knight__sword-hilt"></div>
                                    <div className="knight__sword-guard"></div>
                                    <div className="knight__sword-blade"></div>
                                </div>
                                <div className="knight__shield"></div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Knight 5 */}
                    <div className="soldier-runner soldier-runner--5">
                        <div className="soldier">
                            <div className="medieval-knight medieval-knight--green">
                                <div className="knight__helmet"></div>
                                <div className="knight__body"></div>
                                <div className="knight__cape knight__cape--green"></div>
                                <div className="knight__legs">
                                    <div className="knight__leg-left"></div>
                                    <div className="knight__leg-right"></div>
                                </div>
                                <div className="knight__sword">
                                    <div className="knight__sword-hilt"></div>
                                    <div className="knight__sword-guard"></div>
                                    <div className="knight__sword-blade"></div>
                                </div>
                                <div className="knight__shield"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Simple transition text - no loading animation */}
                <div className="page-transition__content">
                    <div className="transition-fact">
                        <p>{currentFact}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
