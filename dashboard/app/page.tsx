'use client';

import { useState } from 'react';

interface TeamMember {
  name: string;
  hours: number;
}

const initialData: TeamMember[] = [
  { name: '田中太郎', hours: 160 },
  { name: '佐藤花子', hours: 145 },
  { name: '鈴木一郎', hours: 152 },
  { name: '山田美咲', hours: 138 },
  { name: '高橋健太', hours: 168 },
  { name: '渡辺由美', hours: 155 },
];

export default function Dashboard() {
  const [teamData] = useState<TeamMember[]>(initialData);
  const maxHours = Math.max(...teamData.map(m => m.hours));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* ヘッダー */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">
              チーム稼働率ダッシュボード
            </h1>
            <p className="text-slate-600">
              月間稼働時間の可視化
            </p>
          </div>

          {/* 統計情報 */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-blue-600 font-medium">平均稼働時間</p>
              <p className="text-2xl font-bold text-blue-900">
                {Math.round(teamData.reduce((sum, m) => sum + m.hours, 0) / teamData.length)}h
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-sm text-green-600 font-medium">最大稼働時間</p>
              <p className="text-2xl font-bold text-green-900">{maxHours}h</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="text-sm text-purple-600 font-medium">チームメンバー</p>
              <p className="text-2xl font-bold text-purple-900">{teamData.length}人</p>
            </div>
          </div>

          {/* グラフ */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-700 mb-4">
              メンバー別稼働時間
            </h2>

            {teamData.map((member, index) => {
              const percentage = (member.hours / maxHours) * 100;

              return (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-medium text-slate-700">
                      {member.name}
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {member.hours}h
                    </span>
                  </div>

                  <div className="relative h-8 bg-slate-100 rounded-lg overflow-hidden">
                    <div
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500 ease-out flex items-center justify-end pr-3"
                      style={{ width: `${percentage}%` }}
                    >
                      {percentage > 20 && (
                        <span className="text-xs font-semibold text-white">
                          {member.hours}h
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* フッター */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <p className="text-xs text-slate-500 text-center">
              最終更新: {new Date().toLocaleDateString('ja-JP')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
