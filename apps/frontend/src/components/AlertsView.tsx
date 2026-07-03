import { MOCK_ALERTS } from "@/data/mock-alerts";
import { SeverityBadge } from "./SeverityBadge";

export function AlertsView() {
	return (
		<div className="flex-1 flex-col p-6 bg-navy-950 overflow-hidden">
			<div className="mb-6 space-y-4 flex flex-col ">
				<h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Historique des Alertes

					<span className="bg-blue-600/20 text-blue-400 text-xs font-bold px-2 py-0.5 rounded-full ml-1">{MOCK_ALERTS.length}</span>
				</h2>

				<div className="flex gap-2">
					<input
						type="text"
						placeholder="Rechercher..."
						className="bg-navy-800 border border-gray-700/50 rounded-lg px-3 py-2 text-sm text-gray-300 placeholder-gray-500 focus:border-blue-500/50 focus:outline-none w-64"
					/>
					<select className="bg-navy-800 border border-gray-700/50 rounded-lg px-3 py-2 text-xs text-gray-400 outline-none">
						<option>Sévérité ▾</option>
					</select>
					<select className="bg-navy-800 border border-gray-700/50 rounded-lg px-3 py-2 text-xs text-gray-400 outline-none">
						<option>Unité ▾</option>
					</select>
				</div>
			</div>

			<div>
				<table className="w-full">
					<thead className="bg-navy-900/50 text-[10px] font-semibold text-gray-500 uppercase tracking-wider sticky top-0">
						<tr>
							<th className="py-3 px-4">Sévérité</th>
							<th className="py-3 px-4">Heure</th>
							<th className="py-3 px-4">Unité</th>
							<th className="py-3 px-4">Type</th>
							<th className="py-3 px-4">Description</th>
							<th className="py-3 px-4 text-right">Actions</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-700/30">
						{MOCK_ALERTS.map((alert) => {
							let borderClass = "border-l-transparent";
							if (alert.severity === "CRITICAL") borderClass = "border-l-red-500";
							if (alert.severity === "WARNING") borderClass = "border-l-amber-500";
							return (
								<tr
									key={alert.id}
									className={`
                                        border-l-2 transition-colors
                                        ${borderClass} 
                                        ${alert.isRead ? "bg-navy-800/40" : "bg-navy-800/800"} 
                                        hover:bg-navy-800
                                    `}
								>
									<td className="py-3 px-4">
										<SeverityBadge severity={alert.severity} />
									</td>
									<td className="py-3 px-4 font-mono text-sm text-gray-300">
										{new Date(alert.timestamp).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
									</td>
									<td className="py-3 px-4 text-sm font-semibold text-white">
										{alert.callsign}
									</td>
									<td className="py-3 px-4 text-sm text-gray-300">
										{alert.type}
									</td>
									<td className="py-3 px-4 text-xs text-gray-500 truncate max-w-[300px]">
										{alert.description}
									</td>
									<td className="py-3 px-4 text-right">
										<button className="text-xs text-blue-400 border border-blue-500/30 rounded-lg px-3 py-1 hover:bg-blue-500/10 transition-colors">
											Localiser
										</button>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>

		</div>
	)
}